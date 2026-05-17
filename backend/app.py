import os, json, pickle, traceback, datetime, urllib.parse
import numpy as np
from flask import Flask, request, jsonify, redirect, url_for
from flask_cors import CORS
from flask_jwt_extended import JWTManager, create_access_token
from flask_socketio import SocketIO, emit, join_room
from mongoengine import connect
from dotenv import load_dotenv
from authlib.integrations.flask_client import OAuth
from train_model import train_model

# Load environment variables
load_dotenv()

# ────────────────────────────────────────────────
# App setup
# ────────────────────────────────────────────────
app = Flask(__name__)

@app.before_request
def log_request_info():
    print(f"[{datetime.datetime.now().isoformat()}] {request.method} {request.url}")
app.config['SECRET_KEY'] = os.getenv("JWT_SECRET", "secret")
app.config['JWT_SECRET_KEY'] = os.getenv("JWT_SECRET", "secret")
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = datetime.timedelta(days=7)

# CORS setup to match Node.js
CORS(app, resources={r"/*": {"origins": ["https://health-guard-eight.vercel.app", "http://localhost:5173"]}}, supports_credentials=True)

# Initialize JWT
jwt = JWTManager(app)

# Custom JWT error loaders to match Node.js response structures
@jwt.expired_token_loader
def expired_token_callback(jwt_header, jwt_payload):
    return jsonify({"success": False, "message": "Invalid token"}), 401

@jwt.invalid_token_loader
def invalid_token_callback(error):
    return jsonify({"success": False, "message": "Invalid token"}), 401

@jwt.unauthorized_loader
def missing_token_callback(error):
    return jsonify({"success": False, "message": "No token provided"}), 401


# Initialize SocketIO
socketio = SocketIO(app, cors_allowed_origins="*")

# Initialize OAuth
oauth = OAuth(app)
google = oauth.register(
    name='google',
    client_id=os.getenv("GOOGLE_CLIENT_ID"),
    client_secret=os.getenv("GOOGLE_CLIENT_SECRET"),
    access_token_url='https://accounts.google.com/o/oauth2/token',
    access_token_params=None,
    authorize_url='https://accounts.google.com/o/oauth2/auth',
    authorize_params=None,
    api_base_url='https://www.googleapis.com/oauth2/v1/',
    userinfo_endpoint='https://openidconnect.googleapis.com/v1/userinfo',
    client_kwargs={'scope': 'openid email profile'},
)

github = oauth.register(
    name='github',
    client_id=os.getenv("GITHUB_CLIENT_ID"),
    client_secret=os.getenv("GITHUB_CLIENT_SECRET"),
    access_token_url='https://github.com/login/oauth/access_token',
    access_token_params=None,
    authorize_url='https://github.com/login/oauth/authorize',
    authorize_params=None,
    api_base_url='https://api.github.com/',
    client_kwargs={'scope': 'user:email'},
)

# Database connection
mongo_uri = os.getenv("MONGO_URI")
if mongo_uri:
    try:
        connect(host=mongo_uri)
        print("[OK] MongoDB connected successfully via mongoengine")
    except Exception as e:
        print(f"[ERROR] MongoDB connection error: {e}")
else:
    print("⚠️ MONGO_URI not found in .env file")

# Import models
from models.message import Message
from models.user import User

# Import Blueprints
from routes.auth_routes import auth_bp
from routes.chat_routes import chat_bp
from routes.chatbot_routes import chatbot_bp

# Register Blueprints with prefixes to match Node.js
app.register_blueprint(auth_bp, url_prefix='/api/auth')
app.register_blueprint(chat_bp, url_prefix='/api/chat')
app.register_blueprint(chatbot_bp, url_prefix='/api/chatbot')

# ────────────────────────────────────────────────
# Socket.io logic
# ────────────────────────────────────────────────
@socketio.on('connect')
def handle_connect():
    print(f'A user connected: {request.sid}')

@socketio.on('join')
def handle_join(user_id):
    join_room(user_id)
    print(f'User {user_id} joined their room')

@socketio.on('sendMessage')
def handle_send_message(data):
    try:
        senderId = data.get('senderId')
        receiverId = data.get('receiverId')
        text = data.get('text')
        senderRole = data.get('senderRole')
        senderName = data.get('senderName')
        receiverName = data.get('receiverName')

        new_msg = Message(
            senderId=senderId,
            receiverId=receiverId,
            text=text,
            senderRole=senderRole,
            senderName=senderName,
            receiverName=receiverName
        )
        new_msg.save()

        msg_json = new_msg.to_json()
        
        # Send to receiver and sender (sync)
        emit('receiveMessage', msg_json, room=receiverId)
        emit('receiveMessage', msg_json, room=senderId)
    except Exception as e:
        print(f"Socket error: {e}")

@socketio.on('disconnect')
def handle_disconnect():
    print('User disconnected')

# ────────────────────────────────────────────────
# OAuth Routes (replicated from Node.js)
# ────────────────────────────────────────────────
@app.route('/api/auth/google')
def google_login():
    role = request.args.get('role', 'patient')
    redirect_uri = url_for('google_authorize', _external=True)
    return google.authorize_redirect(redirect_uri, state=role)

@app.route('/api/auth/google/callback')
def google_authorize():
    frontend_url = os.getenv("FRONTEND_URL", "http://localhost:5173")
    try:
        token = google.authorize_access_token()
        resp = google.get('userinfo')
        user_info = resp.json()
        email = user_info.get('email')
        if not email:
            print("[OAuth] No email found from Google")
            return redirect(f"{frontend_url}/login?error=true")
        email = email.lower()
        name = user_info.get('name', 'Google User')
        role = request.args.get('state', 'patient')

        user = User.objects(email=email).first()
        if not user:
            user = User(name=name, email=email, password='oauth_dummy_password', role=role)
            user.hash_password()
            user.save()
        
        access_token = create_access_token(identity=str(user.id), additional_claims={"email": user.email, "role": user.role}, expires_delta=datetime.timedelta(days=7))
        
        return redirect(f"{frontend_url}/login?token={access_token}&role={user.role}&name={urllib.parse.quote(user.name)}&email={urllib.parse.quote(user.email)}")
    except Exception as e:
        print(f"[OAuth] Google auth error: {e}")
        return redirect(f"{frontend_url}/login?error=true")

@app.route('/api/auth/github')
def github_login():
    role = request.args.get('role', 'patient')
    redirect_uri = url_for('github_authorize', _external=True)
    return github.authorize_redirect(redirect_uri, state=role)

@app.route('/api/auth/github/callback')
def github_authorize():
    frontend_url = os.getenv("FRONTEND_URL", "http://localhost:5173")
    try:
        token = github.authorize_access_token()
        resp = github.get('user/emails')
        emails = resp.json()
        
        # Check if we got a valid list
        if not isinstance(emails, list) or not emails:
            user_resp = github.get('user')
            user_data = user_resp.json()
            email = user_data.get('email')
            if not email:
                print("[OAuth] No email found in user details from GitHub")
                return redirect(f"{frontend_url}/login?error=true")
        else:
            email = next((e['email'] for e in emails if e.get('primary') and e.get('verified')), None)
            if not email:
                email = emails[0].get('email')
            if not email:
                print("[OAuth] No email found from GitHub emails")
                return redirect(f"{frontend_url}/login?error=true")
        
        email = email.lower()
        
        user_resp = github.get('user')
        user_data = user_resp.json()
        name = user_data.get('name') or user_data.get('login') or 'GitHub User'
        role = request.args.get('state', 'patient')

        user = User.objects(email=email).first()
        if not user:
            user = User(name=name, email=email, password='oauth_dummy_password', role=role)
            user.hash_password()
            user.save()
        
        access_token = create_access_token(identity=str(user.id), additional_claims={"email": user.email, "role": user.role}, expires_delta=datetime.timedelta(days=7))
        
        return redirect(f"{frontend_url}/login?token={access_token}&role={user.role}&name={urllib.parse.quote(user.name)}&email={urllib.parse.quote(user.email)}")
    except Exception as e:
        print(f"[OAuth] GitHub auth error: {e}")
        return redirect(f"{frontend_url}/login?error=true")


# ────────────────────────────────────────────────
# ML Model Loading (Keep from old app.py)
# ────────────────────────────────────────────────
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "health_risk_model.pkl")
META_PATH = os.path.join(BASE_DIR, "model_meta.json")

model_pkg = None
model_meta = {}

def load_model():
    global model_pkg, model_meta

    # Auto train model if missing
    if not os.path.exists(MODEL_PATH):
        print("Model not found. Training new model...")
        train_model()

    try:
        with open(MODEL_PATH, "rb") as f:
            model_pkg = pickle.load(f)

        if os.path.exists(META_PATH):
            with open(META_PATH) as f:
                model_meta = json.load(f)

        print(f"Model loaded - accuracy: {model_meta.get('accuracy', '?')}")

    except Exception as e:
        print(f"Error loading model: {e}")

load_model()

# ────────────────────────────────────────────────
# Risk Prediction Routes
# ────────────────────────────────────────────────
def calc_bmi(weight_kg, height_cm):
    return round(weight_kg / ((height_cm / 100.0) ** 2), 2)

def to_bool(val):
    if val is None: return 0
    if isinstance(val, str): return 1 if val.lower() in ("yes", "y", "1", "true", "on") else 0
    return int(val)

def build_features(data):
    bmi = data["bmi"]
    bmi_cat = min(int(np.digitize(bmi, [18.5, 24.9, 29.9, 100]) - 1), 3)
    pulse_p = int(data["systolic_bp"]) - int(data["diastolic_bp"])
    act_score = int(data["daily_steps"]) / 1000.0
    sleep_q = int(6 <= float(data["sleep_hours"]) <= 9)
    hypert = int(int(data["systolic_bp"]) >= 130 or int(data["diastolic_bp"]) >= 80)
    high_chol = int(int(data["cholesterol"]) >= 200)
    risk_sc = (to_bool(data["smoker"]) + to_bool(data["alcohol"]) +
               to_bool(data["family_history"]) + hypert + high_chol)
    gender_enc = 1 if str(data["gender"]).strip().lower() in ("male", "m", "1") else 0

    row = {
        "age": int(data["age"]), "gender": gender_enc, "bmi": bmi, "daily_steps": int(data["daily_steps"]),
        "sleep_hours": float(data["sleep_hours"]), "water_intake_l": float(data["water_intake_l"]),
        "calories_consumed": int(data["calories_consumed"]), "smoker": to_bool(data["smoker"]),
        "alcohol": to_bool(data["alcohol"]), "resting_hr": int(data["resting_hr"]),
        "systolic_bp": int(data["systolic_bp"]), "diastolic_bp": int(data["diastolic_bp"]),
        "cholesterol": int(data["cholesterol"]), "family_history": to_bool(data["family_history"]),
        "bmi_category": bmi_cat, "pulse_pressure": pulse_p, "activity_score": act_score,
        "sleep_quality": sleep_q, "hypertension": hypert, "high_cholesterol": high_chol, "risk_score": risk_sc,
    }
    return np.array([[row[f] for f in model_pkg["features"]]])

def risk_advice(prob, data):
    level = "LOW" if prob < 0.35 else ("MEDIUM" if prob < 0.65 else "HIGH")
    base_tips = ["Stay hydrated.", "Get 7–9 hours sleep.", "8,000–10,000 steps.", "Balanced diet.", "Regular check-ups."]
    high_tips = ["⚠ Consult physician.", "Monitor BP.", "Limit alcohol.", "Lipid panel test.", "Family history follow-up."]
    tips = (high_tips + base_tips[:2]) if level == "HIGH" else base_tips
    diseases = []
    if int(data.get("cholesterol", 0)) >= 200 or int(data.get("systolic_bp", 0)) >= 130: diseases.append("Cardiovascular Disease")
    if float(data.get("bmi", 0)) >= 25: diseases.append("Type 2 Diabetes Risk")
    if to_bool(data.get("smoker", 0)): diseases.append("Respiratory Conditions")
    if not diseases: diseases = ["No immediate concern"]
    return {"level": level, "diseases": diseases, "tips": tips}

@app.route("/predict", methods=["POST"])
def predict():
    if model_pkg is None: return jsonify({"error": "Model not loaded"}), 503
    try:
        data = request.get_json(force=True)
        # Field mapping
        for f, b in {"weight":"weight_kg", "height":"height_cm", "water_intake":"water_intake_l", "calories":"calories_consumed"}.items():
            if f in data and b not in data: data[b] = data[f]
        if "bmi" not in data:
            if all(k in data for k in ("weight_kg", "height_cm")): data["bmi"] = calc_bmi(float(data["weight_kg"]), float(data["height_cm"]))
            else: return jsonify({"error": "Provide weight+height or bmi"}), 400
        
        required = ["age", "gender", "daily_steps", "sleep_hours", "water_intake_l", "calories_consumed", "smoker", "alcohol", "resting_hr", "systolic_bp", "diastolic_bp", "cholesterol", "family_history", "bmi"]
        if any(data.get(f) == "" or f not in data for f in required): return jsonify({"error": "Missing fields"}), 400

        features = build_features(data)
        prob = float(model_pkg["model"].predict_proba(features)[0][1])
        advice = risk_advice(prob, data)
        return jsonify({
            "disease_risk": int(model_pkg["model"].predict(features)[0]),
            "risk_probability": round(prob * 100, 1), "risk_level": advice["level"],
            "bmi": round(data["bmi"], 2), "possible_diseases": advice["diseases"],
            "health_tips": advice["tips"], "model_accuracy": model_meta.get("accuracy", "N/A"),
        })
    except Exception:
        traceback.print_exc()
        return jsonify({"error": "Prediction failed"}), 500

@app.route("/model-info")
def model_info():
    return jsonify(model_meta) if model_meta else (jsonify({"error": "No metadata"}), 404)

@app.route("/api/health")
@app.route("/health")
def health():
    return jsonify({"success": True, "status": "ok", "model_loaded": model_pkg is not None, "timestamp": datetime.datetime.now().isoformat()})

@app.route("/")
def index():
    return jsonify({"status": "running", "message": "Smart Healthcare System - Unified Flask API"})
if __name__ == "__main__":
    port = int(os.environ.get("PORT", 7860))

    socketio.run(
        app,
        host="0.0.0.0",
        port=port,
        debug=False
    )

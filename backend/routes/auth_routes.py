from flask import Blueprint, request, jsonify, redirect, url_for
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from models.user import User
from models.otp import Otp
from utils.email_utils import send_email
import datetime
import os
import traceback
from authlib.integrations.flask_client import OAuth


auth_bp = Blueprint('auth', __name__)

# JWT Secret is handled by Flask-JWT-Extended config in app.py

@auth_bp.route('/send-otp', methods=['POST'])
def send_otp():
    try:
        data = request.get_json()
        email = data.get('email')
        if not email:
            return jsonify({"success": False, "message": "Email required"}), 400

        normalized_email = email.lower()

        # Check if user already exists
        if User.objects(email=normalized_email).first():
            return jsonify({"success": False, "message": "Email already registered"}), 400

        # Generate OTP
        otp_code = Otp.generate_otp()

        # Save to DB
        otp_doc = Otp(
            email=normalized_email,
            otp=otp_code,
            purpose='registration',
            expires_at=datetime.datetime.utcnow() + datetime.timedelta(minutes=5)
        )
        otp_doc.save()

        # Send email
        if send_email(normalized_email, "Your Verification Code", f"Your verification code is {otp_code}. It expires in 5 minutes."):
            return jsonify({"success": True, "message": "OTP sent successfully"})
        else:
            otp_doc.delete()
            return jsonify({"success": False, "message": "Failed to send OTP email"}), 500

    except Exception as e:
        print(f"Server error: {e}")
        return jsonify({"success": False, "message": "Server error"}), 500

@auth_bp.route('/verify-otp', methods=['POST'])
def verify_otp():
    try:
        data = request.get_json()
        email = data.get('email')
        otp = data.get('otp')
        
        if not email or not otp:
            return jsonify({"success": False, "message": "Email and OTP required"}), 400

        valid_otp = Otp.find_valid_otp(email, otp, 'registration')
        if not valid_otp:
            return jsonify({"success": False, "message": "Invalid or expired OTP"}), 400

        valid_otp.verified = True
        valid_otp.save()

        return jsonify({"success": True, "message": "OTP verified successfully"})
    except Exception as e:
        return jsonify({"success": False, "message": "Server error"}), 500

@auth_bp.route('/register', methods=['POST'])
def register():
    try:
        data = request.get_json()
        name = data.get('name')
        email = data.get('email')
        password = data.get('password')
        role = data.get('role')
        spec = data.get('spec', '')

        if not name or not email or not password or not role:
            return jsonify({"success": False, "message": "Please provide all required fields"}), 400

        if role not in ['patient', 'doctor']:
            return jsonify({"success": False, "message": "Role must be either patient or doctor"}), 400

        normalized_email = email.lower()

        if User.objects(email=normalized_email).first():
            return jsonify({"success": False, "message": "Email already registered"}), 400

        # Verify OTP
        verified_otp = Otp.objects(email=normalized_email, purpose='registration', verified=True).first()
        if not verified_otp:
            return jsonify({"success": False, "message": "Email not verified. Please verify OTP first."}), 400

        verified_otp.delete()

        user = User(
            name=name,
            email=normalized_email,
            password=password, # Will be hashed in hash_password()
            role=role,
            spec=spec
        )
        user.hash_password()
        user.save()

        token = create_access_token(identity=str(user.id), additional_claims={"email": user.email, "role": user.role}, expires_delta=datetime.timedelta(days=7))

        return jsonify({
            "success": True,
            "message": "User registered successfully",
            "data": {
                "user": user.to_json(),
                "token": token
            }
        }), 201

    except Exception as e:
        print(f"Register error: {e}")
        return jsonify({"success": False, "message": "Server error during registration"}), 500

@auth_bp.route('/login', methods=['POST'])
def login():
    try:
        data = request.get_json()
        print(f"[AUTH LOGIN] Received request payload: {data}")
        
        email = data.get('email')
        password = data.get('password')
        role = data.get('role')

        if not email or not password or not role:
            print("[AUTH LOGIN] Validation failed: Missing email, password, or role")
            return jsonify({"success": False, "message": "Please provide email, password, and role"}), 400

        normalized_email = email.strip().lower()
        user = User.objects(email=normalized_email).first()

        if not user:
            print(f"[AUTH LOGIN] Database lookup failed: No user found with email: {normalized_email}")
            return jsonify({"success": False, "message": "Invalid credentials"}), 401
            
        print(f"[AUTH LOGIN] User document found in MongoDB: {user.email}")
        print(f"[AUTH LOGIN] Role validation: Expected = '{role}', Actual = '{user.role}'")

        if user.role != role:
            print(f"[AUTH LOGIN] Role mismatch for {normalized_email}. Expected '{role}', got '{user.role}'")
            return jsonify({"success": False, "message": "Invalid credentials"}), 401

        print(f"[AUTH LOGIN] Verifying password hash format for {normalized_email}: '{user.password[:15]}...'")
        is_pwd_valid = user.check_password(password)
        print(f"[AUTH LOGIN] Password check result for {normalized_email}: {is_pwd_valid}")

        if not is_pwd_valid:
            print(f"[AUTH LOGIN] Password verification failed for {normalized_email}")
            return jsonify({"success": False, "message": "Invalid credentials"}), 401

        token = create_access_token(
            identity=str(user.id),
            additional_claims={"email": user.email, "role": user.role},
            expires_delta=datetime.timedelta(days=7)
        )
        print(f"[AUTH LOGIN] Login successful for {normalized_email}. Generated JWT token: {token[:20]}...")

        return jsonify({
            "success": True,
            "message": "Login successful",
            "data": {
                "user": user.to_json(),
                "token": token
            }
        })

    except Exception as e:
        print(f"[AUTH LOGIN] Critical error during login: {e}")
        traceback.print_exc()
        return jsonify({"success": False, "message": "Server error during login"}), 500


@auth_bp.route('/verify', methods=['GET'])
@jwt_required()
def verify():
    try:
        user_id = get_jwt_identity()
        user = User.objects(id=user_id).first()

        if not user:
            return jsonify({"success": False, "message": "User not found"}), 401

        # Get token from header
        token = request.headers.get('Authorization').split(' ')[1]

        return jsonify({
            "success": True,
            "data": {
                "user": user.to_json(),
                "token": token
            }
        })
    except Exception as e:
        return jsonify({"success": False, "message": "Invalid token"}), 401

# OAuth will be handled in app.py or a separate config because it needs the oauth object

from mongoengine import Document, StringField, EmailField, DictField, DateTimeField, EnumField, BooleanField
import bcrypt
import datetime

class User(Document):
    name = StringField(required=True)
    email = EmailField(required=True, unique=True)
    password = StringField(required=True)
    role = StringField(choices=['patient', 'doctor'], required=True)
    
    # Doctor fields
    spec = StringField(default='')
    degree = StringField(default='')
    exp = StringField(default='')
    fee = StringField(default='')
    hospital = StringField(default='')
    city = StringField(default='')
    desc = StringField(default='')
    avail = DictField(default={})
    
    created_at = DateTimeField(default=datetime.datetime.utcnow)
    updated_at = DateTimeField(default=datetime.datetime.utcnow)

    meta = {
        'collection': 'users',
        'strict': False
    }

    def hash_password(self):
        self.password = bcrypt.hashpw(self.password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

    def check_password(self, password):
        # If password in DB is not hashed (doesn't start with $), it is stored as plaintext
        if not self.password.startswith('$'):
            if self.password == password:
                print(f"[AUTH] Plaintext password matched for {self.email}. Automatically migrating to bcrypt...")
                self.password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
                self.save()
                return True
            return False

        try:
            return bcrypt.checkpw(password.encode('utf-8'), self.password.encode('utf-8'))
        except Exception as e:
            print(f"[AUTH] Bcrypt check error for {self.email}: {e}")
            # If there's a format issue but the plaintext matches, handle fallback
            if self.password == password:
                print(f"[AUTH] Fallback plaintext match for {self.email} (despite hash format issue). Migrating to bcrypt...")
                self.password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
                self.save()
                return True
            return False

    def to_json(self):
        return {
            "id": str(self.id),
            "_id": str(self.id),
            "name": self.name,
            "email": self.email,
            "role": self.role,
            "spec": self.spec,
            "degree": self.degree,
            "exp": self.exp,
            "fee": self.fee,
            "hospital": self.hospital,
            "city": self.city,
            "desc": self.desc,
            "avail": self.avail,
            "createdAt": self.created_at.isoformat(),
            "updatedAt": self.updated_at.isoformat()
        }

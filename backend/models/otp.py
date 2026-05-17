from mongoengine import Document, StringField, EmailField, DateTimeField, BooleanField
import datetime
import random

class Otp(Document):
    email = EmailField(required=True)
    otp = StringField(required=True)
    purpose = StringField(choices=['registration', 'password_reset'], default='registration')
    expires_at = DateTimeField(required=True)
    verified = BooleanField(default=False)
    created_at = DateTimeField(default=datetime.datetime.utcnow)

    meta = {
        'collection': 'otps',
        'strict': False,
        'indexes': [
            {'fields': ['expires_at'], 'expireAfterSeconds': 0}
        ]
    }

    @staticmethod
    def generate_otp():
        return str(random.randint(100000, 999999))

    @classmethod
    def find_valid_otp(cls, email, otp, purpose='registration'):
        return cls.objects(
            email=email.lower(),
            otp=otp,
            purpose=purpose,
            verified=False,
            expires_at__gt=datetime.datetime.utcnow()
        ).first()

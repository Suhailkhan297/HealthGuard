from mongoengine import Document, StringField, DateTimeField, BooleanField
import datetime

class Message(Document):
    senderId = StringField(required=True)
    receiverId = StringField(required=True)
    senderName = StringField()
    receiverName = StringField()
    text = StringField(required=True)
    senderRole = StringField(choices=['patient', 'doctor'], required=True)
    timestamp = DateTimeField(default=datetime.datetime.utcnow)
    isRead = BooleanField(default=False)

    meta = {
        'collection': 'messages',
        'strict': False
    }

    def to_json(self):
        return {
            "id": str(self.id),
            "_id": str(self.id),
            "senderId": self.senderId,
            "receiverId": self.receiverId,
            "senderName": self.senderName,
            "receiverName": self.receiverName,
            "text": self.text,
            "senderRole": self.senderRole,
            "timestamp": self.timestamp.isoformat(),
            "isRead": self.isRead
        }

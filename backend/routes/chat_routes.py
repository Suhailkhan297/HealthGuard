from flask import Blueprint, jsonify
from models.message import Message
from mongoengine import Q

chat_bp = Blueprint('chat', __name__)

@chat_bp.route('/history/<userId>/<otherId>', methods=['GET'])
@chat_bp.route('/history/<userId>/<otherId>/', methods=['GET'])
def get_history(userId, otherId):
    try:
        messages = Message.objects(
            (Q(senderId=userId) & Q(receiverId=otherId)) |
            (Q(senderId=otherId) & Q(receiverId=userId))
        ).order_by('timestamp')
        
        return jsonify({
            "success": True,
            "data": [m.to_json() for m in messages]
        })
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@chat_bp.route('/chats/<userId>', methods=['GET'])
@chat_bp.route('/chats/<userId>/', methods=['GET'])
def get_chats(userId):
    try:
        messages = Message.objects(
            Q(senderId=userId) | Q(receiverId=userId)
        ).order_by('-timestamp')

        chat_partners = {}
        for m in messages:
            partner_id = m.receiverId if m.senderId == userId else m.senderId
            partner_name = m.receiverName if m.senderId == userId else m.senderName
            
            if partner_id not in chat_partners:
                chat_partners[partner_id] = {
                    "id": partner_id,
                    "name": partner_name,
                    "lastMsg": m.text,
                    "time": m.timestamp.isoformat()
                }

        return jsonify({
            "success": True,
            "data": list(chat_partners.values())
        })
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os

def send_email(email, subject, message):
    smtp_user = os.getenv("EMAIL_USER") or os.getenv("SMTP_USER")
    smtp_pass = os.getenv("EMAIL_PASS") or os.getenv("SMTP_PASS")
    
    smtp_host = os.getenv("SMTP_HOST")
    if not smtp_host:
        if smtp_user and "gmail.com" in smtp_user.lower():
            smtp_host = "smtp.gmail.com"
        else:
            smtp_host = "smtp-relay.brevo.com"
            
    smtp_port = int(os.getenv("SMTP_PORT", 587))

    try:
        msg = MIMEMultipart()
        msg['From'] = f"HealthGuard <{smtp_user}>"
        msg['To'] = email
        msg['Subject'] = subject

        msg.attach(MIMEText(message, 'plain'))
        msg.attach(MIMEText(f"<p>{message}</p>", 'html'))

        with smtplib.SMTP(smtp_host, smtp_port) as server:
            server.starttls()
            server.login(smtp_user, smtp_pass)
            server.send_message(msg)
        
        print("✅ Email sent")
        return True
    except Exception as e:
        print(f"❌ Email failed: {e}")
        return False

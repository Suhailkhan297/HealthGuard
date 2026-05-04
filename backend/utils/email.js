const nodemailer = require('nodemailer');

const sendEmail = async ({ email, subject, message }) => {
  try {
    const transporter = nodemailer.createTransport({
      host: "smtp-relay.brevo.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });

    await transporter.sendMail({
      from: `"HealthGuard" <${process.env.SMTP_USER}>`,
      to: email,
      subject: subject,
      text: message,
      html: `<p>${message}</p>`
    });

    console.log("✅ Email sent");

  } catch (error) {
    console.error("❌ Email failed:", error);
    throw error;
  }
};

module.exports = sendEmail;
// server/utils/mailer.js
const nodemailer = require("nodemailer");

// Auto-select secure based on port if not explicitly set
const EMAIL_PORT = process.env.EMAIL_PORT || 587;
const EMAIL_SECURE = process.env.EMAIL_SECURE
  ? process.env.EMAIL_SECURE === "true"
  : EMAIL_PORT == 465; // port 465 -> SSL

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || "smtp.gmail.com",
  port: EMAIL_PORT,
  secure: EMAIL_SECURE,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // App password recommended
  },
  tls: {
    // Allow self-signed certs (needed for some networks)
    rejectUnauthorized: false,
  },
});

// Verify connection configuration
transporter.verify((err, success) => {
  if (err) console.error("Mailer verification failed:", err);
  else console.log("Mailer is ready to send emails ✅");
});

// Send OTP email function
const sendOTPEmail = async ({ toEmail, otp }) => {
  try {
    const mailOptions = {
      from: `"Platform Inc" <${process.env.EMAIL_USER}>`,
      to: toEmail,
      subject: "Your OTP Code for Password Reset",
      html: `
        <div style="font-family: Arial, sans-serif; color: #121212;">
          <h2 style="color:#57007B;">Platform Inc</h2>
          <p>Hello,</p>
          <p>Use the following <strong>4-digit OTP code</strong> to reset your password:</p>
          <h1 style="color:#F76680;">${otp}</h1>
          <p>This OTP is valid for <strong>10 minutes</strong>. Do not share it with anyone.</p>
          <p>If you didn’t request a password reset, please ignore this email.</p>
          <hr />
          <p style="font-size:12px; color:#999;">&copy; ${new Date().getFullYear()} Platform Inc. All rights reserved.</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`OTP sent to ${toEmail}: ${otp}`);
  } catch (error) {
    console.error("Error sending OTP email:", error);
    throw new Error("Unable to send OTP email. Check network or credentials.");
  }
};

module.exports = sendOTPEmail;

const nodemailer = require("nodemailer");

const sendEmail = async (to, otp) => {
  // Create a transporter using real SMTP credentials from .env
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false, // use STARTTLS
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const info = await transporter.sendMail({
    from: '"Auth Project" <' + process.env.SMTP_USER + ">",
    to: to,
    subject: "Your OTP Code",
    text: `Your OTP is: ${otp}. It will expire in 5 minutes.`,
    html: `<h2>Your OTP is: ${otp}</h2><p>It will expire in 5 minutes.</p>`,
  });

  // For Gmail, we can't get a preview URL like ethereal, so return success info
  return info.messageId;
};

module.exports = sendEmail;

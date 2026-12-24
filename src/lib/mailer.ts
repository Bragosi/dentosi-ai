import "server-only";
import nodemailer from "nodemailer";

if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
  console.warn("[mailer] SMTP_USER or SMTP_PASS is not set — emails will fail to send.");
}

// Gmail requires an App Password (not your normal password) in SMTP_PASS.
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },     
});

export default transporter;

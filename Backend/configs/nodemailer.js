import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const EMAIL_USER = process.env.EMAIL_USER;
const EMAIL_PASS = process.env.EMAIL_PASS;

if (!EMAIL_USER || !EMAIL_PASS) {
  console.error("Email credentials are missing in environment variables.");
}

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,

  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS,
  },

  connectionTimeout: 15000,
  greetingTimeout: 15000,
  socketTimeout: 20000,
});

// Check SMTP connection when backend starts
transporter
  .verify()
  .then(() => {
    console.log("Gmail SMTP connection successful.");
  })
  .catch((error) => {
    console.error("Gmail SMTP connection failed:", {
      message: error.message,
      code: error.code,
      command: error.command,
    });
  });

const sendEmail = async ({ to, subject, html }) => {
  try {
    if (!EMAIL_USER || !EMAIL_PASS) {
      throw new Error("EMAIL_USER or EMAIL_PASS is missing.");
    }

    const info = await transporter.sendMail({
      from: {
        name: "FixNear",
        address: EMAIL_USER,
      },
      to,
      subject,
      html,
    });

    if (!info.accepted || info.accepted.length === 0) {
      throw new Error("Email was not accepted by the recipient server.");
    }

    return info;
  } catch (error) {
    console.error("Email sending failed:", {
      message: error.message,
      code: error.code,
      command: error.command,
      response: error.response,
    });

    throw error;
  }
};

export default sendEmail;

import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const emailConfig = {
  service: "gmail",
  auth: {
    user: process.env.PORTAL_EMAIL,
    pass: process.env.PORTAL_PASSWORD,
  },
};

async function sendEmailOTP(mail, otp , type = "verification") {
  const transporter = nodemailer.createTransport(emailConfig);
  const isForgotPassword = type === "forgot-password";
  const mailOptions = {
    from: process.env.PORTAL_EMAIL,
    to: mail,
    subject: isForgotPassword
      ? "Forgot Password - OTP Code"
      : "Email Verification - OTP Code",

    html: `
      <div style="font-family: Arial; padding: 20px;">

        <h2>
          ${isForgotPassword ? "Reset Your Password" : "Verify Your Email"}
        </h2>

        <p>
          ${
            isForgotPassword
              ? "We received a request to reset your password. Use the OTP below to continue."
              : "Thank you for registering. Please use the OTP below to verify your email address."
          }
        </p>

        <h1 style="
          font-size: 36px;
          font-weight: 900;
          letter-spacing: 10px;
          color: #2563eb;
        ">
          ${otp}
        </h1>

        <p>This OTP is valid for 5 minutes.</p>

        <p>Please do not share this code with anyone.</p>

        <p>Best Regards,<br>Authentication Team</p>

      </div>

      </body>
    </html>
  `
  };

  try {
    await transporter.sendMail(mailOptions);
    return `OTP sent to ${mail} via email`;
  } catch (error) {
    throw `Error sending OTP to ${mail} via email: ${error}`;
  }
}

export { sendEmailOTP };

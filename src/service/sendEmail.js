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

async function sendEmailOTP(mail, otp) {
  const transporter = nodemailer.createTransport(emailConfig);

  const mailOptions = {
    from: process.env.PORTAL_EMAIL,
    to: mail,
    subject: "OTP Verification",
    html: `
    <!DOCTYPE html>
    <html>
      <body style="font-family: Arial, sans-serif; padding: 20px;">

        <h2>Hello!</h2>

        <p>Thank you for registering with us.</p>

        <p>Your OTP for email verification is:</p>

        <div style="
          font-size: 36px;
          font-weight: 900;
          letter-spacing: 10px;
          margin: 25px 0;
        ">
          ${otp}
        </div>

        <p>This OTP is valid for 1 minutes.</p>

        <p>Please do not share this code with anyone.</p>

        <p>Best Regards,<br>Authentication Team</p>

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

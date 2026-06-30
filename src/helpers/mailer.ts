import User from "@/models/user.model";
import bcryptjs from "bcryptjs";
import nodemailer from "nodemailer";
import { getEmailTemplate } from "@/templates/emailTemplate";

export const sendEmail = async ({
  email,
  emailType,
  userId,
}: {
  email: string;
  emailType: "VERIFY" | "RESET";
  userId: string;
}) => {
  try {
    // Generate Token
    const hashToken = await bcryptjs.hash(userId.toString(), 10);

    // Save Token in Database
    if (emailType === "VERIFY") {
      await User.findByIdAndUpdate(
        userId,
        {
          $set: {
            verifyToken: hashToken,
            verifyTokenExpiry: new Date(Date.now() + 3600000), // 1 hour
          },
        },
        { new: true }
      );
    } else {
      await User.findByIdAndUpdate(
        userId,
        {
          $set: {
            forgetPasswordToken: hashToken,
            forgetPasswordExpiry: new Date(Date.now() + 3600000), // 1 hour
          },
        },
        { new: true }
      );
    }

    // SMTP Transport
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: false, // true only if port = 465
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Generate Link
    const actionLink =
      emailType === "VERIFY"
        ? `${process.env.DOMAIN}/verifyemail?token=${hashToken}`
        : `${process.env.DOMAIN}/resetpassword?token=${hashToken}`;

    // HTML Template
    const html = getEmailTemplate(emailType, actionLink);

    // Send Email
    const info = await transporter.sendMail({
      from: `"Ahmad Naveed" <${process.env.SMTP_USER}>`,
      to: email,
      subject:
        emailType === "VERIFY"
          ? "Verify Your Email"
          : "Reset Your Password",
      html,
    });

    console.log("Email Sent Successfully:", info.messageId);

    return info;
  } catch (error: any) {
    console.error("Email Error:", error);
    throw new Error(error.message);
  }
};
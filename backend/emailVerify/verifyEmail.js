import nodemailer from "nodemailer";
import "dotenv/config";
import { verifyEmailTemplate } from "./templates/verifyEmailTemplate.js";

export const verifyEmail = async (token, email) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
  });

  const htmlTemplate = verifyEmailTemplate(token, email);

  const mailConfigurations = {
    from: process.env.MAIL_USER,
    to: email,
    subject: "Email Verification",
    html: htmlTemplate,
  };

  transporter.sendMail(mailConfigurations, (error, info) => {
    if (error) {
      throw new Error(error);
    }
    console.log("Email sent successfully");
    console.log(info);
  });
};

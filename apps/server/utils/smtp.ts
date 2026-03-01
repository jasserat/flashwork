import nodemailer from "nodemailer";

export const smtp = nodemailer.createTransport({
     host: "smtp.titan.email",
     port: 465,
     secure: true,
     auth: {
          user: process.env.SMTP_USERNAME,
          pass: process.env.SMTP_PASSWORD,
     },
});

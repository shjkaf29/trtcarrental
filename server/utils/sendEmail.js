import nodemailer from "nodemailer";

const sendEmail = async (to, otp) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject: "TRT Car Rental OTP Verification",
    html: `
      <div style="font-family:sans-serif">
        <h2>Email Verification</h2>
        <p>Your OTP Code:</p>
        <h1>${otp}</h1>
        <p>This code expires in 10 minutes.</p>
      </div>
    `,
  });
};

export default sendEmail;

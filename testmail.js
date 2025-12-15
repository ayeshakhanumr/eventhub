require("dotenv").config();
const transporter = require("./src/utils/mailer");

transporter.sendMail({
  from: process.env.EMAIL_USER,
  to: process.env.EMAIL_USER,
  subject: "Test Mail",
  text: "Email is working ✅",
})
.then(() => console.log("✅ Email sent successfully"))
.catch(err => console.error("❌ Email error:", err));

const {sendMail} = require('../services/mailServices')
const {createOtp} = require('./otpHandler');
const handleEmail = async (req, res) => {
  try {
    const { email, subject, text } = req.body;

    if (!email || !subject || !text) {
      return res.status(400).json({ error: 'Email, subject, and text are required.' });
    }

   const otp = createOtp();
    await sendMail(email, subject, `${text}\nYour OTP is: ${otp}`);

    return res.status(200).json({ success: true, message: 'Email sent successfully!' });
  } catch (error) {
    console.error("Email error:", error); // <-- show actual reason
    return res.status(500).json({ success: false, error: error.message || "Server error" });
  }
};
module.exports = {handleEmail};

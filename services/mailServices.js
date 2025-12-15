const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    host : 'smtp.gmail.com',
    port : 587,
    secure : false,
    auth : {
        user : process.env.USER,
        pass : process.env.PASS
    }
})

const sendMail = async (to, subject , text) => {
    await transporter.sendMail( {
        to,
        subject,
        text
    })
}

module.exports = {sendMail};
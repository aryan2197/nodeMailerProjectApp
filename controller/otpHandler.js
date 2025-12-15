const {sendMail} = require('../services/mailServices')

const createOtp = () => {
 let length = 5;
let otp = '';
for (let i = 0; i < length; i++) {
  otp += Math.floor(Math.random() * 10);
}
return otp;
}

module.exports = {createOtp};

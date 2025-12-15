const mongoose = require('mongoose');

const connnectDb = async(URL) => {
    try {
        const db = await mongoose.connect(URL);
    } catch (error) {
        console.log('unable to connect');
    }

}


module.exports = {connnectDb};
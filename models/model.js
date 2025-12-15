const { text } = require('express');
const mongoose = require('mongoose');

const fileSchema = new mongoose.Schema({
         email : {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    trim: true,
    },
     subject : {
    type: String,
    required: true,
    unique: true,
    trim: true,
     },
      text : {
    type: String,
    required: true,
    unique: true,
    
      },
})
const User = mongoose.model("emaildata", fileSchema);
module.exports = User;
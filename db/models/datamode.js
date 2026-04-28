const express = require('express');
const mongoose = require('mongoose');

// SCHEMA BANAYENGE TAKI HUM APNE DATABASE ME DATA KO STRUCTURE KAR SKE HUMARA DATA
//KAISA DIKHEGA USKA STRUCTURE DEFINE KARNE KE LIYE SCHEMA BANAYENGE
const userSchema = new mongoose.Schema({
    username: String,
    password: String,
    email: {
        type: String,
        unique: true //YAHAN UNIQUE PROPERTY LAGAYENGE TAKI SAME EMAIL SE DO USER NA BAN SKE
    }
});

// MODEL BANAYENGE TAKI HUM APNE SCHEMA KO DATABASE ME USE KAR SKE , HRR BAAR DATABASE
//PE OPERATIONS KARNE KE LOIYE MODEL KA HI USE KARENGE , JAISE MODEL.CREATE , MODEL.FIND ETC
const usermodel = mongoose.model('User', userSchema);

module.exports = usermodel;
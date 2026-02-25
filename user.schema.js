const mongoose = require('mongoose');
const { timeStamp, time } = require('node:console');
const { create } = require('node:domain');

const userSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    location: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});     
module.exports = {
    User: mongoose.model('User', userSchema)
    }
const mongoose = require('mongoose');
module.exports = mongoose.model('Position', new mongoose.Schema({
    name: String, code: String, baseSalary: Number
}));
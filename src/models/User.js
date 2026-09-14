const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
    username: {type: String, required: true, unique: true},
    password: {type: String, required: true},
    role: {type: String, enum: ['admin', 'hr', 'staff'], default: 'staff'},
    employeeId: {type: mongoose.Schema.Types.ObjectId, ref: 'Employee'}
});
module.exports = mongoose.model('User', userSchema);
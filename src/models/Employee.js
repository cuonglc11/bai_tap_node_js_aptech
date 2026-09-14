const mongoose = require('mongoose');
const empSchema = new mongoose.Schema({
    employeeCode: {type: String, required: true, unique: true},
    fullName: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    phone: {type: String, required: true},
    gender: {type: String, enum: ['male', 'female', 'other']},
    dateOfBirth: Date,
    address: String,
    departmentId: {type: mongoose.Schema.Types.ObjectId, ref: 'Department'},
    positionId: {type: mongoose.Schema.Types.ObjectId, ref: 'Position'},
    managerId: {type: mongoose.Schema.Types.ObjectId, ref: 'Employee'},
    salary: {type: Number, min: 0},
    startDate: Date,
    status: {type: String, enum: ['probation', 'active', 'inactive', 'resigned'], default: 'active'}
});
module.exports = mongoose.model('Employee', empSchema);
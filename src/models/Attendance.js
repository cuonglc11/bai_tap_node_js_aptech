const mongoose = require('mongoose');
const attSchema = new mongoose.Schema({
    employeeId: {type: mongoose.Schema.Types.ObjectId, ref: 'Employee', required: true},
    date: Date,
    checkIn: Date,
    checkOut: Date,
    workingHours: Number,
    status: {type: String, enum: ['present', 'late', 'absent', 'leave']}
});
module.exports = mongoose.model('Attendance', attSchema);
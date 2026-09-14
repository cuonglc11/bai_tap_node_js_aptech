const mongoose = require('mongoose');
const leaveSchema = new mongoose.Schema({
    employeeId: {type: mongoose.Schema.Types.ObjectId, ref: 'Employee', required: true},
    leaveType: {type: String, enum: ['annual', 'sick', 'unpaid']},
    startDate: Date,
    endDate: Date,
    reason: {type: String, required: true},
    status: {type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending'}
});
module.exports = mongoose.model('Leave', leaveSchema);
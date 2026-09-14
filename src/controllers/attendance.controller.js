const Attendance = require('../models/Attendance');
const pagination = require('../utils/pagination');
exports.checkIn = async (req, res) => {
    try {
        const employeeId = req.user.employeeId;
        const today = new Date();
        today.setHours(0,0,0,0);
        const exist = await Attendance.findOne({employeeId, date: {$gte: today}});
        if(exist) return res.status(400).json({message: "Đã checkin hôm nay"});
        const att = new Attendance({employeeId, date: new Date(), checkIn: new Date(), status: 'present'});
        await att.save();
        res.json({message: "Check-in thành công", data: att});
    } catch(e) {
        res.status(500).json({message: "Lỗi server"});
    }
};
exports.checkOut = async (req, res) => {
    try {
        const employeeId = req.user.employeeId;
        const today = new Date();
        today.setHours(0,0,0,0);
        const att = await Attendance.findOne({employeeId, date: {$gte: today}});
        if(!att) return res.status(400).json({message: "Chưa checkin"});
        if(att.checkOut) return res.status(400).json({message: "Đã checkout rồi"});
        att.checkOut = new Date();
        att.workingHours = (att.checkOut - att.checkIn) / 3600000;
        await att.save();
        res.json({message: "Check-out thành công", data: att});
    } catch(e) {
        res.status(500).json({message: "Lỗi server"});
    }
};
exports.getAll = async (req, res) => {
    try {
        const {page=1, limit=10, employeeId, fromDate, toDate} = req.query;
        let query = {};
        if(employeeId) query.employeeId = employeeId;
        if(fromDate || toDate) {
            query.date = {};
            if(fromDate) query.date.$gte = new Date(fromDate);
            if(toDate) query.date.$lte = new Date(toDate);
        }
        const total = await Attendance.countDocuments(query);
        const data = await Attendance.find(query).skip((page-1)*limit).limit(parseInt(limit));
        res.json({message: "Thành công", data, pagination: pagination(page, limit, total)});
    } catch(e) {
        res.status(500).json({message: "Lỗi server"});
    }
};
exports.getMe = async (req, res) => {
    try {
        const data = await Attendance.find({employeeId: req.user.employeeId});
        res.json({message: "Thành công", data});
    } catch(e) {
        res.status(500).json({message: "Lỗi server"});
    }
};
exports.getByEmp = async (req, res) => {
    try {
        const data = await Attendance.find({employeeId: req.params.employeeId});
        res.json({message: "Thành công", data});
    } catch(e) {
        res.status(500).json({message: "Lỗi server"});
    }
};
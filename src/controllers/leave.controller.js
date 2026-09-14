const Leave = require('../models/Leave');
const pagination = require('../utils/pagination');
exports.create = async (req, res) => {
    try {
        const leave = new Leave({...req.body, employeeId: req.user.employeeId, status: 'pending'});
        if(new Date(leave.startDate) > new Date(leave.endDate)) return res.status(400).json({message: "Ngày bắt đầu phải nhỏ hơn ngày kết thúc"});
        await leave.save();
        res.json({message: "Gửi đơn nghỉ phép thành công", data: leave});
    } catch(e) {
        res.status(400).json({message: "Dữ liệu không hợp lệ", errors: [e.message]});
    }
};
exports.getAll = async (req, res) => {
    try {
        const {page=1, limit=10, employeeId, status, leaveType} = req.query;
        let q = {};
        if(employeeId) q.employeeId = employeeId;
        if(status) q.status = status;
        if(leaveType) q.leaveType = leaveType;
        const total = await Leave.countDocuments(q);
        const data = await Leave.find(q).skip((page-1)*limit).limit(parseInt(limit));
        res.json({message: "Thành công", data, pagination: pagination(page, limit, total)});
    } catch(e) {
        res.status(500).json({message: "Lỗi server"});
    }
};
exports.getMe = async (req, res) => {
    try {
        const data = await Leave.find({employeeId: req.user.employeeId});
        res.json({message: "Thành công", data});
    } catch(e) {
        res.status(500).json({message: "Lỗi server"});
    }
};
exports.getById = async (req, res) => {
    try {
        const data = await Leave.findById(req.params.id);
        if(!data) return res.status(404).json({message: "Không tìm thấy dữ liệu"});
        res.json({message: "Thành công", data});
    } catch(e) {
        res.status(500).json({message: "Lỗi server"});
    }
};
exports.approve = async (req, res) => {
    try {
        const leave = await Leave.findById(req.params.id);
        if(!leave) return res.status(404).json({message: "Không tìm thấy dữ liệu"});
        if(leave.status !== 'pending') return res.status(400).json({message: "Đơn đã được xử lý"});
        leave.status = 'approved';
        await leave.save();
        res.json({message: "Đã duyệt", data: leave});
    } catch(e) {
        res.status(500).json({message: "Lỗi server"});
    }
};
exports.reject = async (req, res) => {
    try {
        const leave = await Leave.findById(req.params.id);
        if(!leave) return res.status(404).json({message: "Không tìm thấy dữ liệu"});
        if(leave.status !== 'pending') return res.status(400).json({message: "Đơn đã được xử lý"});
        leave.status = 'rejected';
        await leave.save();
        res.json({message: "Đã từ chối", data: leave});
    } catch(e) {
        res.status(500).json({message: "Lỗi server"});
    }
};
const Employee = require('../models/Employee');
const pagination = require('../utils/pagination');
exports.getAll = async (req, res) => {
    try {
        const {page=1, limit=10, keyword, departmentId, positionId, status, gender, sortBy, order} = req.query;
        let query = {};
        if(keyword) {
            query.$or = [
                {employeeCode: {$regex: keyword, $options: 'i'}},
                {fullName: {$regex: keyword, $options: 'i'}},
                {email: {$regex: keyword, $options: 'i'}},
                {phone: {$regex: keyword, $options: 'i'}}
            ];
        }
        if(departmentId) query.departmentId = departmentId;
        if(positionId) query.positionId = positionId;
        if(status) query.status = status;
        if(gender) query.gender = gender;
        let sortQuery = {};
        if(sortBy) sortQuery[sortBy] = order === 'desc' ? -1 : 1;
        const total = await Employee.countDocuments(query);
        const data = await Employee.find(query).populate('departmentId positionId managerId').sort(sortQuery).skip((page-1)*limit).limit(parseInt(limit));
        res.json({message: "Lấy danh sách nhân viên thành công", data, pagination: pagination(page, limit, total)});
    } catch(e) {
        res.status(500).json({message: "Lỗi server", errors: [e.message]});
    }
};
exports.getById = async (req, res) => {
    try {
        const data = await Employee.findById(req.params.id).populate('departmentId positionId managerId');
        if(!data) return res.status(404).json({message: "Không tìm thấy dữ liệu"});
        res.json({message: "Chi tiết nhân viên", data});
    } catch(e) {
        res.status(400).json({message: "Lỗi id"});
    }
};
exports.create = async (req, res) => {
    try {
        const emp = new Employee(req.body);
        await emp.save();
        res.json({message: "Thêm thành công", data: emp});
    } catch(e) {
        res.status(400).json({message: "Dữ liệu không hợp lệ", errors: [e.message]});
    }
};
exports.update = async (req, res) => {
    try {
        const data = await Employee.findByIdAndUpdate(req.params.id, req.body, {new: true, runValidators: true});
        if(!data) return res.status(404).json({message: "Không tìm thấy dữ liệu"});
        res.json({message: "Cập nhật thành công", data});
    } catch(e) {
        res.status(400).json({message: "Dữ liệu không hợp lệ", errors: [e.message]});
    }
};
exports.remove = async (req, res) => {
    try {
        const data = await Employee.findByIdAndUpdate(req.params.id, {status: 'inactive'}, {new: true});
        if(!data) return res.status(404).json({message: "Không tìm thấy dữ liệu"});
        res.json({message: "Xóa thành công (soft delete)"});
    } catch(e) {
        res.status(400).json({message: "Lỗi id"});
    }
};
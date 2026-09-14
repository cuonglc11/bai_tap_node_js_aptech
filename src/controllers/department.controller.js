const Department = require('../models/Department');
const Employee = require('../models/Employee');
exports.getAll = async (req, res) => res.json(await Department.find());
exports.create = async (req, res) => res.json(await new Department(req.body).save());
exports.update = async (req, res) => res.json(await Department.findByIdAndUpdate(req.params.id, req.body, {new:true}));
exports.remove = async (req, res) => {
    const check = await Employee.findOne({departmentId: req.params.id, status: 'active'});
    if(check) return res.status(400).json({message: "Không thể xóa vì còn nhân viên active"});
    await Department.findByIdAndDelete(req.params.id);
    res.json({message: "Đã xóa"});
};
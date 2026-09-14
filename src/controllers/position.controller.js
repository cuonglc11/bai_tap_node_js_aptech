const Position = require('../models/Position');
const Employee = require('../models/Employee');
exports.getAll = async (req, res) => res.json(await Position.find());
exports.create = async (req, res) => res.json(await new Position(req.body).save());
exports.update = async (req, res) => res.json(await Position.findByIdAndUpdate(req.params.id, req.body, {new:true}));
exports.remove = async (req, res) => {
    const check = await Employee.findOne({positionId: req.params.id, status: 'active'});
    if(check) return res.status(400).json({message: "Không thể xóa vì còn nhân viên"});
    await Position.findByIdAndDelete(req.params.id);
    res.json({message: "Đã xóa"});
};
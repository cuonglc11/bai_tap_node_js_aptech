const User = require('../models/User');
const bcrypt = require('bcrypt');
const genToken = require('../utils/generateToken');
exports.register = async (req, res) => {
    try {
        const hash = await bcrypt.hash(req.body.password, 10);
        const user = new User({...req.body, password: hash});
        await user.save();
        res.json({message: "Đăng ký thành công", data: user});
    } catch(e) {
        res.status(400).json({message: "Lỗi dữ liệu", errors: [e.message]});
    }
};
exports.login = async (req, res) => {
    try {
        const user = await User.findOne({username: req.body.username});
        if(!user || !(await bcrypt.compare(req.body.password, user.password))) {
            return res.status(400).json({message: "Sai thông tin"});
        }
        res.json({token: genToken(user._id, user.role)});
    } catch(e) {
        res.status(500).json({message: "Lỗi server"});
    }
};
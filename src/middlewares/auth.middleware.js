const jwt = require('jsonwebtoken');
const User = require('../models/User');
module.exports = async (req, res, next) => {
    try {
        let token = req.headers.authorization;
        if(!token) return res.status(401).json({message: "Thiếu token"});
        token = token.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await User.findById(decoded.id);
        if(!req.user) return res.status(401).json({message: "User không tồn tại"});
        next();
    } catch(e) {
        res.status(401).json({message: "Token không hợp lệ"});
    }
};
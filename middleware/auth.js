var jwt = require('jsonwebtoken')

function xacthuc(req, res, next) {
    var token = req.header('Authorization')
    if(!token) return res.status(401).send("thieu token")
    try{
        var decoded = jwt.verify(token.replace("Bearer ", ""), process.env.JWT_SECRET)
        req.user = decoded
        next()
    }catch(e){
        res.status(400).send("token sai")
    }
}

function phanquyen(req, res, next) {
    if(req.user.role != 'admin') {
        return res.status(403).send("ko co quyen")
    }
    next()
}

module.exports = {xacthuc, phanquyen}

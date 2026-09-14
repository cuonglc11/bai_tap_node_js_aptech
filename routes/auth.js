var express = require('express')
var router = express.Router()
var User = require('../models/user.js')
var bcrypt = require('bcrypt')
var jwt = require('jsonwebtoken')

router.post('/register', async (req, res) => {
    try{
        var salt = await bcrypt.genSalt(10)
        var passHash = await bcrypt.hash(req.body.password, salt)
        var user = new User({
            username: req.body.username,
            password: passHash,
            role: req.body.role || 'user'
        })
        await user.save()
        res.json(user)
    }catch(e){
        res.status(500).send("loi tao")
    }
})

router.post('/login', async (req, res) => {
    try{
        var user = await User.findOne({username: req.body.username})
        if(!user) return res.status(400).send("sai ten dang nhap")
        var checkPass = await bcrypt.compare(req.body.password, user.password)
        if(!checkPass) return res.status(400).send("sai pass")
        
        var token = jwt.sign({id: user._id, role: user.role}, process.env.JWT_SECRET)
        res.header('Authorization', token).send(token)
    }catch(e){
        res.status(500).send("loi login")
    }
})

module.exports = router

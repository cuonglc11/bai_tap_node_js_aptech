var express = require('express')
var router = express.Router()
var PhongBan = require('../models/phongban.js')
var {xacthuc, phanquyen} = require('../middleware/auth.js')

router.get('/', xacthuc, async (req, res) => {
    var data = await PhongBan.find()
    res.json(data)
})

router.post('/', xacthuc, phanquyen, async (req, res) => {
    var pb = new PhongBan({
        ten: req.body.ten,
        mota: req.body.mota
    })
    await pb.save()
    res.json(pb)
})

router.put('/:id', xacthuc, phanquyen, async (req, res) => {
    var kq = await PhongBan.findByIdAndUpdate(req.params.id, req.body, {new:true})
    res.json(kq)
})

router.delete('/:id', xacthuc, phanquyen, async (req, res) => {
    await PhongBan.findByIdAndDelete(req.params.id)
    res.send("da xoa phong ban")
})

module.exports = router

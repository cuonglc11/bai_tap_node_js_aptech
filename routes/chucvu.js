var express = require('express')
var router = express.Router()
var ChucVu = require('../models/chucvu.js')
var {xacthuc, phanquyen} = require('../middleware/auth.js')

router.get('/', xacthuc, async (req, res) => {
    var data = await ChucVu.find()
    res.json(data)
})

router.post('/', xacthuc, phanquyen, async (req, res) => {
    var cv = new ChucVu({
        ten: req.body.ten,
        heso: req.body.heso
    })
    await cv.save()
    res.json(cv)
})

router.put('/:id', xacthuc, phanquyen, async (req, res) => {
    var kq = await ChucVu.findByIdAndUpdate(req.params.id, req.body, {new:true})
    res.json(kq)
})

router.delete('/:id', xacthuc, phanquyen, async (req, res) => {
    await ChucVu.findByIdAndDelete(req.params.id)
    res.send("da xoa chuc vu")
})

module.exports = router

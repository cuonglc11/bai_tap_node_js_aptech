var express = require('express')
var router = express.Router()
var mongoose = require('mongoose')

var bookSchema = new mongoose.Schema({
    title: String,
    author: String,
    category: String,
    price: Number
})

var Book = mongoose.model('Book', bookSchema)

router.get('/', async (req, res) => {
    try{
        var data = await Book.find()
        res.json(data)
    }catch(e){
        console.log(e)
        res.status(500).send("loi nha")
    }
})

router.get('/category/:category', async function(req, res) {
    try {
        var c = req.params.category
        console.log(c)
        var ds = await Book.find({category: c})
        if(ds == null || ds.length == 0){
            res.json([])
        }else{
            res.json(ds)
        }
    }catch(err){
        res.status(500).send("loi 500")
    }
})

router.get('/:id', async (req, res) => {
    try{
        var id_sach = req.params.id
        var data = await Book.findById(id_sach)
        if(data == null) {
            res.status(404).send("khong co sach")
        } else {
            res.json(data)
        }
    }catch(e){
        res.status(400).send("loi id")
    }
})

router.post('/', async (req, res) => {
    console.log(req.body)
    try{
        var title = req.body.title
        var author = req.body.author
        var category = req.body.category
        var price = req.body.price
        
        if(title == "" || title == undefined){
            return res.status(400).send("chua nhap title")
        }
        
        var sach = new Book({
            title: title,
            author: author,
            category: category,
            price: price
        })
        
        await sach.save()
        res.status(201).json(sach)
    }catch(loi){
        console.log(loi)
        res.status(500).send("loi ko luu dc")
    }
})

router.put('/:id', async (req, res) => {
    try{
        var id = req.params.id
        var body = req.body
        var kq = await Book.findByIdAndUpdate(id, body, {new: true})
        if(kq != null){
            res.json(kq)
        }else{
            res.status(404).send("sai id ko sua dc")
        }
    }catch(loi){
        res.status(400).send("loi")
    }
})

router.delete('/:id', async (req, res) => {
    try{
        var id = req.params.id
        var kq = await Book.findByIdAndDelete(id)
        if(kq != null){
            res.json({thongbao: "da xoa thanh cong"})
        }else{
            res.status(404).send("k tim thay de xoa")
        }
    }catch(e){
        res.status(400).send("loi xoa")
    }
})

module.exports = router

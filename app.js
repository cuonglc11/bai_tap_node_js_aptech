require('dotenv').config()
var express = require('express')
var app = express()
var db = require('./config/db.js')
var bookRoute = require('./routes/bookRoutes.js')

db()

app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.use('/books', bookRoute)

app.use(function(req,res){
    res.status(404).send("404 k tim thay trang")
})

var port = process.env.PORT || 3000
app.listen(port, function(){
    console.log("sever dang chay port " + port)
})

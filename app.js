require('dotenv').config()
var express = require('express')
var app = express()
var db = require('./config/db.js')

var authRoute = require('./routes/auth.js')
var phongbanRoute = require('./routes/phongban.js')
var chucvuRoute = require('./routes/chucvu.js')

db()

app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.use('/auth', authRoute)
app.use('/phongban', phongbanRoute)
app.use('/chucvu', chucvuRoute)

var port = process.env.PORT || 3000
app.listen(port, function(){
    console.log("chay o port " + port)
})

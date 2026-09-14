var mongoose = require('mongoose')
var cvSchema = new mongoose.Schema({
    ten: String,
    heso: Number
})
module.exports = mongoose.model('ChucVu', cvSchema)

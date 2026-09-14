var mongoose = require('mongoose')
var pbSchema = new mongoose.Schema({
    ten: String,
    mota: String
})
module.exports = mongoose.model('PhongBan', pbSchema)

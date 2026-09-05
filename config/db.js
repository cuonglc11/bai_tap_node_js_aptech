var mongoose = require('mongoose')
require('dotenv').config()

async function ketNoi() {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        })
        console.log("ket noi db r")
    }catch(error){
        console.log("loi ket noi")
        console.log(error)
    }
}

module.exports = ketNoi

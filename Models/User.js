var mongoose = require("mongoose")

var BaseSchema = new mongoose.Schema({
    Name:{
        type:String,
        required:true,
    },
    Phone:{
        type:Number,
        required:true
    },
    CIty:{
        type:String,
        default:null
    },
    Date:{
        type:Date,
        default:Date.now
    }
}) 
var User = mongoose.model("User",BaseSchema)

module.exports = User
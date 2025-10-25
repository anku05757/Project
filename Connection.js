var mongoose = require("mongoose")

var Connection = async()=>{
    await mongoose.connect("mongodb://localhost:27017/Flipkart")
    console.log("Connected to MongoDb");
    
}
module.exports = Connection 
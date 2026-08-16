const mongoose = require("mongoose");
const packagedetailSchema = new mongoose.Schema({
    package_id:Number,
    package_name:String,
    duration:String,
    description:String,
    price:Number,
    package_img:String
})

module.exports = mongoose.model("package_detail",packagedetailSchema);
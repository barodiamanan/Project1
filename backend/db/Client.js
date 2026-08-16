const mongoose = require("mongoose");
const clientSchema = new mongoose.Schema({
    client_id:Number,
    client_name:String,
    address:String,
    city:String,
    mobile_no:String,
    email_id:String,
    pwd:String,
    gender:String
})

module.exports = mongoose.model("client_regis",clientSchema);
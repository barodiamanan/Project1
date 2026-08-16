const mongoose = require("mongoose");
const trainerSchema = new mongoose.Schema({
    trainer_id:Number,
    trainer_name:String,
    address:String,
    city:String,
    mobile_no:String,
    email_id:String,
    pwd:String,
    gender:String
})

module.exports = mongoose.model("trainer_detail",trainerSchema);
const mongoose = require("mongoose");
const profileSchema = new mongoose.Schema({
    profile_id:Number,
    trainer_id:Number,
    certification_detail:String,
    experience:String,
    trainer_img:String
})

module.exports = mongoose.model("profile_detail",profileSchema);
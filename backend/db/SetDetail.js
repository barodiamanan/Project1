const mongoose = require("mongoose");
const setdSchema = new mongoose.Schema({
    sets_id:Number,
    day_name:String,
    description:String
})

module.exports = mongoose.model("sets_detail",setdSchema);
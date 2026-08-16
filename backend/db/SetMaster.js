const mongoose = require("mongoose");
const setSchema = new mongoose.Schema({
    sets_id:Number,
    sets_date:Date,
    client_id:Number,
    trainer_id:Number
})

module.exports = mongoose.model("sets_master",setSchema);
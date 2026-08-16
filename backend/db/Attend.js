const mongoose = require("mongoose");
const attendSchema = new mongoose.Schema({
    attend_id:Number,
    attend_date:Date,
    client_id:Number,
    trainer_id:Number
})

module.exports = mongoose.model("attend_detail",attendSchema);
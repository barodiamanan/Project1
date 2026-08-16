const mongoose = require("mongoose");
const dietSchema = new mongoose.Schema({
    diet_id:Number,
    diet_date:Date,
    trainer_id:Number,
    client_id:Number,
    diet_chart:String
})

module.exports = mongoose.model("diet_detail",dietSchema);
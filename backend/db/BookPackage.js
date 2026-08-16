const mongoose = require("mongoose");
const bookpackageSchema = new mongoose.Schema({
    book_id:Number,
    book_date:Date,
    end_date:Date,
    client_id:Number,
    package_id:Number,
    amount:Number
})

module.exports = mongoose.model("book_package",bookpackageSchema);
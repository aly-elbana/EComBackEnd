const mongoose = require("mongoose");

const orderItemsSchema = new mongoose.Schema({

    name: { type: String, required: true },
    quantity: { type: Number, required: true },
    image: { type: String },
    price: { type: Number, required: true },
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true,
    },
});



module.exports = mongoose.model("OrderItems", orderItemsSchema);
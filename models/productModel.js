const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    category: { type: String, required: true, enum: ["shirts", "shoes", "caps"] },
    name: { type: String, required: [true, "Product name is required."], trim: true },
    desc: { type: String, required: [true, "Product description is required."], trim: true },
    price: { type: Number, required: [true, "Price is required."], min: [0, "Price must be a non-negative number."] },
    img: {
      type: String,
      required: [true, "Product image URL is required."],
      trim: true,
      match: [/^https?:\/\/.+/, "Image URL must start with http:// or https://"]
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);

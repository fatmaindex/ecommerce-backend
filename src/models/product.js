// const mongoose = require("mongoose");

// const productSchema = new mongoose.Schema({
//   id: { type: Number, required: true, unique: true },
//   title: { type: String, required: true },
//   price: { type: Number, required: true },
//   image: { type: String },
//   category: { type: String },
//   quantity: { type: Number, default: 1 }
// }, { timestamps: true });

// module.exports = mongoose.model("Product", productSchema);



const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true },
    title: { type: String, required: true }, // e.g. "Toyota Corolla 2023"
    price: { type: Number, required: true },
    brand: { type: String }, // e.g. "Toyota"
    model: { type: String }, // e.g. "Corolla"
    year: { type: Number },
    description: { type: String, default: "" },
    images: { type: [String], default: [] }, // array of image paths/urls
    countInStock: { type: Number, default: 1 },
    category: { type: String }, // e.g. "Sedan", "SUV", "Sports"
    image: { type: String }, // kept for backward compatibility with old frontend code
    quantity: { type: Number, default: 1 }, // kept for backward compatibility
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
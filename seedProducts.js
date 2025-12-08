
// const fs = require("fs");
// const mongoose = require("mongoose");
// const Product = require("./src/models/product");
// require("dotenv").config();

// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log("MongoDB connected"))
//   .catch(err => console.error("MongoDB connection error:", err));

// const importData = async () => {
//   try {
//     await Product.deleteMany(); // يمسح كل المنتجات القديمة

//     const rawData = fs.readFileSync("db.json", "utf-8"); 
//     const products = JSON.parse(rawData).map(p => ({ ...p, id: Number(p.id) }));

//     await Product.insertMany(products);

//     console.log("Products Imported Successfully!");
//     process.exit();
//   } catch (err) {
//     console.error("Error importing products:", err);
//     process.exit(1);
//   }
// };

// importData();

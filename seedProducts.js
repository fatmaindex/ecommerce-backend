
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




/**
 * seedProducts.js
 *
 * Run this once to fill your MongoDB "products" collection with sample cars.
 *
 * 1) Make sure your .env (or wherever you keep it) has MONGO_URI
 * 2) npm install dotenv (if not installed already)
 * 3) node seedProducts.js
 *
 * NOTE: the "images" below use picsum.photos placeholders so you have
 * something to look at immediately. Replace them with real car photos:
 *   - download free car images from pexels.com or unsplash.com
 *   - put them in /public/uploads/cars/
 *   - reference them as "/uploads/cars/your-file-name.jpg"
 */



require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./src/models/product"); // adjust path to your actual model file

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/ecommerce";

const cars = [
  {
    id: 1,
    title: "Toyota Corolla 2023",
    brand: "Toyota",
    model: "Corolla",
    year: 2023,
    price: 22000,
    description: "Reliable and fuel-efficient sedan, perfect for daily commuting.",
    category: "Sedan",
    images: ["https://picsum.photos/seed/toyota-corolla/640/480"],
    countInStock: 8,
  },
  {
    id: 2,
    title: "Honda Civic 2023",
    brand: "Honda",
    model: "Civic",
    year: 2023,
    price: 24000,
    description: "Sporty design with excellent handling and modern tech features.",
    category: "Sedan",
    images: ["https://picsum.photos/seed/honda-civic/640/480"],
    countInStock: 6,
  },
  {
    id: 3,
    title: "BMW 3 Series 2022",
    brand: "BMW",
    model: "3 Series",
    year: 2022,
    price: 45000,
    description: "Luxury sedan with a powerful engine and premium interior.",
    category: "Luxury",
    images: ["https://picsum.photos/seed/bmw-3series/640/480"],
    countInStock: 3,
  },
  {
    id: 4,
    title: "Mercedes-Benz C-Class 2023",
    brand: "Mercedes-Benz",
    model: "C-Class",
    year: 2023,
    price: 48000,
    description: "Elegant styling combined with advanced safety technology.",
    category: "Luxury",
    images: ["https://picsum.photos/seed/mercedes-cclass/640/480"],
    countInStock: 4,
  },
  {
    id: 5,
    title: "Ford Mustang 2023",
    brand: "Ford",
    model: "Mustang",
    year: 2023,
    price: 39000,
    description: "Iconic American muscle car with thrilling performance.",
    category: "Sports",
    images: ["https://picsum.photos/seed/ford-mustang/640/480"],
    countInStock: 5,
  },
  {
    id: 6,
    title: "Chevrolet Camaro 2023",
    brand: "Chevrolet",
    model: "Camaro",
    year: 2023,
    price: 37000,
    description: "Bold sports car with aggressive styling and strong power.",
    category: "Sports",
    images: ["https://picsum.photos/seed/chevrolet-camaro/640/480"],
    countInStock: 4,
  },
  {
    id: 7,
    title: "Toyota RAV4 2023",
    brand: "Toyota",
    model: "RAV4",
    year: 2023,
    price: 29000,
    description: "Versatile compact SUV with great safety ratings.",
    category: "SUV",
    images: ["https://picsum.photos/seed/toyota-rav4/640/480"],
    countInStock: 10,
  },
  {
    id: 8,
    title: "Hyundai Tucson 2023",
    brand: "Hyundai",
    model: "Tucson",
    year: 2023,
    price: 27000,
    description: "Stylish SUV with a spacious interior and modern features.",
    category: "SUV",
    images: ["https://picsum.photos/seed/hyundai-tucson/640/480"],
    countInStock: 7,
  },
  {
    id: 9,
    title: "Kia Sportage 2023",
    brand: "Kia",
    model: "Sportage",
    year: 2023,
    price: 26000,
    description: "Affordable SUV with excellent warranty and tech features.",
    category: "SUV",
    images: ["https://picsum.photos/seed/kia-sportage/640/480"],
    countInStock: 9,
  },
  {
    id: 10,
    title: "Nissan Altima 2023",
    brand: "Nissan",
    model: "Altima",
    year: 2023,
    price: 23000,
    description: "Comfortable sedan with a smooth ride and good fuel economy.",
    category: "Sedan",
    images: ["https://picsum.photos/seed/nissan-altima/640/480"],
    countInStock: 8,
  },
  {
    id: 11,
    title: "Audi A4 2022",
    brand: "Audi",
    model: "A4",
    year: 2022,
    price: 42000,
    description: "Premium sedan with quattro all-wheel drive and sleek design.",
    category: "Luxury",
    images: ["https://picsum.photos/seed/audi-a4/640/480"],
    countInStock: 3,
  },
  {
    id: 12,
    title: "Volkswagen Golf 2023",
    brand: "Volkswagen",
    model: "Golf",
    year: 2023,
    price: 25000,
    description: "Compact hatchback known for its build quality and handling.",
    category: "Hatchback",
    images: ["https://picsum.photos/seed/vw-golf/640/480"],
    countInStock: 6,
  },
  {
    id: 13,
    title: "Porsche 911 2023",
    brand: "Porsche",
    model: "911",
    year: 2023,
    price: 115000,
    description: "Legendary sports car offering unmatched driving dynamics.",
    category: "Sports",
    images: ["https://picsum.photos/seed/porsche-911/640/480"],
    countInStock: 2,
  },
  {
    id: 14,
    title: "Jeep Wrangler 2023",
    brand: "Jeep",
    model: "Wrangler",
    year: 2023,
    price: 33000,
    description: "Rugged off-roader built for adventure on any terrain.",
    category: "SUV",
    images: ["https://picsum.photos/seed/jeep-wrangler/640/480"],
    countInStock: 5,
  },
  {
    id: 15,
    title: "Tesla Model 3 2023",
    brand: "Tesla",
    model: "Model 3",
    year: 2023,
    price: 41000,
    description: "All-electric sedan with cutting-edge autopilot technology.",
    category: "Electric",
    images: ["https://picsum.photos/seed/tesla-model3/640/480"],
    countInStock: 7,
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB:", MONGO_URI);

    // clear existing products first so re-running doesn't duplicate
    await Product.deleteMany({});
    console.log("Old products removed");

    await Product.insertMany(cars);
    console.log(`Inserted ${cars.length} cars successfully`);

    process.exit(0);
  } catch (err) {
    console.error("Seeding failed:", err);
    process.exit(1);
  }
}

seed();




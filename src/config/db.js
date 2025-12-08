require('dotenv').config();
const mongoose = require('mongoose');

async function connectDB() {
  try {
    console.log("Connecting to:", process.env.MONGO_URI);

    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`MongoDB connected successfully: ${conn.connection.host}`);
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
  }
}

module.exports = connectDB;

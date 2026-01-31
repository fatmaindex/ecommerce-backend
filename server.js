require('dotenv').config();
const express = require('express');
const https = require('https');
const fs = require("fs");
const cors = require('cors');
const app = express();
const connectDB = require('./src/config/db');
const cookieParser = require('cookie-parser');

const productRoutes = require('./src/routes/productRoutes');
const authRoutes = require('./src/routes/authRoutes');
const userRoutes = require('./src/routes/userRoutes');
const cartRoutes = require('./src/routes/cartRoutes');

connectDB();

// express middlewere
// middlewere to but the body json coming from the clint in the req.body
app.use(express.json());
app.use(cookieParser()); 

// cors= cross origin resouse sharing
// السيرفر بيقول:
// اسمح للـ frontend اللي جاي منhttps://localhost:4200  
// إنه يستقبل response ويبعت cookies
app.use(cors({
  origin: 'https://localhost:4200',
  credentials: true
}));

// product routes
app.use('/api/products', productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/cart", cartRoutes);

const httpsOptions = {
  key: fs.readFileSync("./cert/localhost-key.pem"),
  cert: fs.readFileSync("./cert/localhost.pem"),
};

const PORT = process.env.PORT || 3000;
https.createServer(httpsOptions, app).listen(PORT, () => {
  console.log("🚀 HTTPS Server running on https://localhost:3000");
  console.log("Mongo URI:", process.env.MONGO_URI);

});

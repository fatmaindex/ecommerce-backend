require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const connectDB = require('./src/config/db'); 
const productRoutes = require('./src/routes/productRoutes'); 

connectDB();

app.use(express.json());

app.use(cors({ origin: 'http://localhost:4200' }));

// test route
app.get('/', (req, res) => {
  res.send('E-commerce Backend API is running!');
});

// product routes
app.use('/api/products', productRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

// Route imports
const productsRoutes = require('./routes/products');
const cartRoutes = require('./routes/cart');
const checkoutRoutes = require('./routes/checkout');

const app = express();

app.use(cors());
app.use(bodyParser.json());

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/vibe_cart', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Basic test data seeding
const Product = require('./models/Product');
Product.countDocuments().then(count => {
  if (count === 0) {
    Product.insertMany([
      { name: 'Wireless Mouse', price: 900 },
      { name: 'USB Keyboard', price: 1200 },
      { name: 'LED Monitor', price: 8000 },
      { name: 'Pendrive', price: 450 },
      { name: 'Headphones', price: 1500 },
    ]);
  }
});

// API routes
app.use('/api/products', productsRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/checkout', checkoutRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));

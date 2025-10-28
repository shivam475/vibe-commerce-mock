const express = require('express');
const router = express.Router();
const CartItem = require('../models/CartItem');

// POST /api/checkout: {cartItems}
router.post('/', async (req, res) => {
  const cart = await CartItem.find().populate('product');
  let total = 0;

  cart.forEach(i => {
    total += i.product.price * i.qty;
  });

  // Clear the cart after mock checkout
  await CartItem.deleteMany();

  res.json({
    receipt: {
      cart,
      total,
      timestamp: new Date(),
    }
  });
});

module.exports = router;

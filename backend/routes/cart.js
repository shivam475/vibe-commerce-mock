const express = require('express');
const router = express.Router();
const CartItem = require('../models/CartItem');
const Product = require('../models/Product');

// Add item to cart: POST /api/cart {productId, qty}
router.post('/', async (req, res) => {
  const { productId, qty } = req.body;
  let item = await CartItem.findOne({ product: productId });
  if (item) {
    item.qty += qty;
    await item.save();
  } else {
    item = await CartItem.create({ product: productId, qty });
  }
  res.json(item);
});

// Remove item from cart: DELETE /api/cart/:id
router.delete('/:id', async (req, res) => {
  await CartItem.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

// Get cart items and total: GET /api/cart
router.get('/', async (req, res) => {
  const items = await CartItem.find().populate('product');
  let total = 0;
  items.forEach(i => {
    total += i.product.price * i.qty;
  });
  res.json({ items, total });
});

module.exports = router;

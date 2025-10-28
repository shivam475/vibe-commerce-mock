import React, { useState, useEffect } from 'react';
import Products from './components/Products';
import Cart from './components/Cart';
import CheckoutModal from './components/CheckoutModal';
import './App.css';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [showCheckout, setShowCheckout] = useState(false);
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    fetchProducts();
    fetchCart();
  }, []);

  const fetchProducts = async () => {
    const res = await fetch('http://localhost:5000/api/products');
    setProducts(await res.json());
  };

  const fetchCart = async () => {
    const res = await fetch('http://localhost:5000/api/cart');
    const data = await res.json();
    setCartItems(data.items);
    setTotal(data.total);
  };

  const handleAddToCart = async (productId) => {
    await fetch('http://localhost:5000/api/cart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, qty: 1 }),
    });
    fetchCart();
  };

  const handleRemoveFromCart = async (cartId) => {
    await fetch(`http://localhost:5000/api/cart/${cartId}`, { method: 'DELETE' });
    fetchCart();
  };

  const handleUpdateQty = async (cartId, productId, qty) => {
    await fetch(`http://localhost:5000/api/cart/${cartId}`, { method: 'DELETE' });
    await fetch('http://localhost:5000/api/cart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, qty }),
    });
    fetchCart();
  };

  const handleCheckout = async (user) => {
    const res = await fetch('http://localhost:5000/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cartItems }),
    });
    const data = await res.json();
    setReceipt({ ...data.receipt, ...user });
    fetchCart();
    setShowCheckout(false);
  };

  return (
    <div className="container">
      <h2>Vibe Commerce Mock Cart</h2>
      <Products products={products} addToCart={handleAddToCart} />
      <Cart
        cartItems={cartItems}
        total={total}
        remove={handleRemoveFromCart}
        updateQty={handleUpdateQty}
        showCheckout={() => setShowCheckout(true)}
      />
      {showCheckout && (
        <CheckoutModal
          onClose={() => setShowCheckout(false)}
          onSubmit={handleCheckout}
          receipt={receipt}
        />
      )}
      {receipt && (
        <div className="receipt">
          <h3>Order Receipt</h3>
          <p>Name: {receipt.name}</p>
          <p>Email: {receipt.email}</p>
          <p>Total: ₹{receipt.total}</p>
          <p>Timestamp: {new Date(receipt.timestamp).toLocaleString()}</p>
        </div>
      )}
    </div>
  );
}

export default App;

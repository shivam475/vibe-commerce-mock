import React from 'react';

function Cart({ cartItems, total, remove, updateQty, showCheckout }) {
  return (
    <div className="cart-view">
      <h3>Cart</h3>
      {cartItems.length === 0 ? (
        <p>No items.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map(item => (
              <tr key={item._id}>
                <td>{item.product.name}</td>
                <td>
                  <input
                    type="number"
                    min="1"
                    value={item.qty}
                    onChange={e =>
                      updateQty(item._id, item.product._id, Number(e.target.value))
                    }
                  />
                </td>
                <td>₹{item.product.price * item.qty}</td>
                <td>
                  <button onClick={() => remove(item._id)}>Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <div>
        <b>Total:</b> ₹{total}
      </div>
      <button onClick={showCheckout} disabled={!cartItems.length}>
        Checkout
      </button>
    </div>
  );
}

export default Cart;

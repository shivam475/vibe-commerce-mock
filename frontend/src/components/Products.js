import React from 'react';

function Products({ products, addToCart }) {
  return (
    <div className="products-grid">
      {products.map(product => (
        <div key={product._id} className="product-item">
          <h4>{product.name}</h4>
          <p>₹{product.price}</p>
          <button onClick={() => addToCart(product._id)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default Products;

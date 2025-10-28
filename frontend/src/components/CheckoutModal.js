import React, { useState } from 'react';

function CheckoutModal({ onClose, onSubmit, receipt }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  return (
    <div className="modal">
      <h3>Checkout</h3>
      <form
        onSubmit={e => {
          e.preventDefault();
          onSubmit({ name, email });
        }}>
        <div>
          <input
            required
            placeholder="Name"
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </div>
        <div>
          <input
            required
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </div>
        <button type="submit">Submit</button>
        <button onClick={onClose} type="button">
          Cancel
        </button>
      </form>
    </div>
  );
}

export default CheckoutModal;

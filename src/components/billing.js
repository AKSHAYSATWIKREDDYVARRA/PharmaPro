import React, { useState } from 'react';
import '../styles/billing.css';


function Billing({ cartItems, onCompleteOrder }) {
  const [discountType, setDiscountType] = useState('percentage'); // 'percentage' or 'flat'
  const [discountValue, setDiscountValue] = useState(0);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  let discountAmount = 0;
  if (discountType === 'percentage') {
    discountAmount = subtotal * (discountValue / 100);
  } else if (discountType === 'flat') {
    discountAmount = discountValue;
  }
  if (discountAmount > subtotal) discountAmount = subtotal; // avoid negative totals

  const total = subtotal - discountAmount;

  return (
    <div className="billing-container">
      <h2>Order Summary</h2>
      <table className="billing-table">
        <thead>
          <tr>
            <th>Medicine</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map(item => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.price}</td>
              <td>{item.quantity}</td>
              <td>{item.price * item.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="discount-section">
        <label>
          <input
            type="radio"
            value="percentage"
            checked={discountType === 'percentage'}
            onChange={() => setDiscountType('percentage')}
          />
          Percentage
        </label>
        <label>
          <input
            type="radio"
            value="flat"
            checked={discountType === 'flat'}
            onChange={() => setDiscountType('flat')}
          />
          Flat Amount
        </label>
        <input
          type="number"
          min="0"
          value={discountValue}
          onChange={(e) => setDiscountValue(Number(e.target.value))}
          placeholder="Discount"
        />
      </div>

      <div className="total-summary">
        <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
        <p>Discount: ₹{discountAmount.toFixed(2)}</p>
        <p><strong>Total: ₹{total.toFixed(2)}</strong></p>
      </div>

      <button disabled={cartItems.length === 0} onClick={onCompleteOrder}>
        Complete Order
      </button>
    </div>
  );
}

export default Billing;

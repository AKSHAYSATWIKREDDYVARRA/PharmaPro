import React from 'react';
import '../styles/medicineList.css';

function Cart({ cartItems, onRemove, onUpdateQuantity }) {
  // Calculate total cart amount
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <div>No items in cart.</div>
      ) : (
        <table className="cart-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Unit Price</th>
              <th>Quantity</th>
              <th>Subtotal</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.price}</td>
                <td>
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) =>
                      onUpdateQuantity(item.id, Number(e.target.value))
                    }
                    style={{ width: "60px" }}
                  />
                </td>
                <td>{item.price * item.quantity}</td>
                <td>
                  <button onClick={() => onRemove(item.id)}>Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan="3" style={{fontWeight:'bold'}}>Total</td>
              <td style={{fontWeight:'bold'}}>{total}</td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      )}
    </div>
  );
}

export default Cart;

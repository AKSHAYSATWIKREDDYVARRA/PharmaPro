import React, { useState } from 'react';
import MedicineList from './components/medicineList';
import Cart from './components/cart';
import './styles/App.css';

function App() {
  const [activeModule, setActiveModule] = useState('inventory');
  const [cartItems, setCartItems] = useState([]);

  // Cart logic (same as before)
  const handleAddToCart = (medicine) => {
    setCartItems((prev) => {
      const found = prev.find((item) => item.id === medicine.id);
      if (found) {
        return prev.map((item) =>
          item.id === medicine.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, medicine];
    });
  };

  const handleRemoveFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleUpdateQuantity = (id, newQuantity) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  return (
    <div className="App">
      <nav className="navbar">
        <span className="nav-logo">PharmaPro</span>
        <div className="nav-buttons">
          <button
            className={activeModule === 'inventory' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setActiveModule('inventory')}
          >
            Inventory
          </button>
          <button
            className={activeModule === 'cart' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setActiveModule('cart')}
          >
            Cart
          </button>
          {/* More buttons for future modules */}
        </div>
      </nav>
      {activeModule === 'inventory' &&
        <MedicineList onAddToCart={handleAddToCart} />}
      {activeModule === 'cart' &&
        <Cart
          cartItems={cartItems}
          onRemove={handleRemoveFromCart}
          onUpdateQuantity={handleUpdateQuantity}
        />}
    </div>
  );
}

export default App;

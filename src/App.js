import React, { useState } from 'react';
import MedicineList from './components/medicineList';
import Cart from './components/cart';
import Billing from './components/billing';
import SalesHistory from './components/SalesHistory';
import Dashboard from './components/Dashboard';
import Auth from './components/Auth';
import './styles/pharmaPro.css';
import './styles/App.css';

function App() {
  const [user, setUser] = useState(null); // tracks logged in user
  const [activeModule, setActiveModule] = useState('dashboard');
  const [cartItems, setCartItems] = useState([]);
  const [salesHistory, setSalesHistory] = useState([]);

  const handleAddToCart = (medicine) => {
    setCartItems((prev) => {
      const found = prev.find((item) => item.id === medicine.id);
      if (found) {
        return prev.map((item) =>
          item.id === medicine.id ? { ...item, quantity: item.quantity + 1 } : item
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
      prev.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item))
    );
  };

  const handleCompleteOrder = () => {
    if (cartItems.length === 0) {
      alert('Cart is empty');
      return;
    }
    const newSale = {
      date: new Date().toISOString(),
      items: [...cartItems],
      total: cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    };
    setSalesHistory((prev) => [newSale, ...prev]);
    setCartItems([]);
    setActiveModule('dashboard');
    alert('Order completed and recorded in sales history.');
  };

  if (!user) {
    // User not logged in — show Auth page only
    return <Auth onLogin={setUser} />;
  }

  // Logged-in UI with navbar and content
  return (
    <div className="App">
      <nav className="navbar">
        <span className="nav-logo">PharmaPro</span>
        <div className="nav-buttons">
          <button
            className={activeModule === 'dashboard' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setActiveModule('dashboard')}
          >
            Dashboard
          </button>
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
          <button
            className={activeModule === 'billing' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setActiveModule('billing')}
            disabled={cartItems.length === 0}
          >
            Checkout
          </button>
          <button
            className={activeModule === 'salesHistory' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setActiveModule('salesHistory')}
          >
            Sales History
          </button>
          <button onClick={() => setUser(null)} className="nav-btn">
            Logout
          </button>
        </div>
      </nav>

      {activeModule === 'dashboard' && <Dashboard />}
      {activeModule === 'inventory' && <MedicineList onAddToCart={handleAddToCart} />}
      {activeModule === 'cart' && (
        <Cart
          cartItems={cartItems}
          onRemove={handleRemoveFromCart}
          onUpdateQuantity={handleUpdateQuantity}
        />
      )}
      {activeModule === 'billing' && (
        <Billing cartItems={cartItems} onCompleteOrder={handleCompleteOrder} />
      )}
      {activeModule === 'salesHistory' && <SalesHistory sales={salesHistory} />}
    </div>
  );
}

export default App;

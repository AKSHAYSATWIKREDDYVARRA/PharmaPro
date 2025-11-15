import React, { useState } from 'react';
import MedicineList from './components/medicineList';
import Medicine from './components/medicine';
import './styles/App.css';

function App() {
  const [activeModule, setActiveModule] = useState('inventory');

  return (
    <div className="App">
      <nav className="navbar">
        <div className="nav-logo">PharmaPro</div>
        <div className="nav-buttons">
          <button
            className={activeModule === 'inventory' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setActiveModule('inventory')}
          >
            Inventory
          </button>
          <button
            className={activeModule === 'medicine' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setActiveModule('medicine')}
          >
            Medicine Editor
          </button>
          {/* Future modules: Add more buttons here */}
          {/* <button className="nav-btn" onClick={() => setActiveModule('sales')}>Sales</button> */}
        </div>
      </nav>
      {activeModule === 'inventory' && <MedicineList />}
      {activeModule === 'medicine' && <Medicine initialName="Paracetamol" />}
    </div>
  );
}

export default App;

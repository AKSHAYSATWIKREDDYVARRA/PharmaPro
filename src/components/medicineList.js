import React, { useState, useEffect } from 'react';
import medicineData from '../data/medicines_mock_250_with_cost.json';
import '../styles/medicineList.css';

function MedicineList() {
  const [medicines, setMedicines] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      setMedicines(medicineData);
      setLoading(false);
    } catch {
      setError('Failed to load medicines');
      setLoading(false);
    }
  }, []);

  const filteredMedicines = medicines.filter((med) =>
    med.medicine_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div>Medicines are loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="medicinelist-container" style={{ width: '100%', maxWidth: 'none', margin: '24px auto' }}>
      <h2>Medicine Inventory</h2>
      <input
        type="text"
        placeholder="Search medicines..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="medicine-search-box"
      />

      <table className="medicinelist-table"> 
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>                             
            <th>Drug Name</th>
            <th>Form</th>
            <th>Manufacturer</th>
            <th>Cost (₹)</th>
          </tr>
        </thead>
        <tbody>
          {filteredMedicines.length > 0 ? (
            filteredMedicines.map((med) => (
              <tr key={med.id}>
                <td>{med.id}</td>
                <td>{med.medicine_name}</td>
                <td>{med.drug_name}</td>
                <td>{med.form}</td>
                <td>{med.manufacturer}</td>
                <td>{med.cost}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ textAlign: 'center' }}>No medicines found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default MedicineList;

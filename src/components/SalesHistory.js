import React from 'react';

function SalesHistory({ sales }) {
  if (!sales.length) return <p>No sales records found.</p>;

  return (
    <div className="sales-history-container">
      <h2>Sales History</h2>
      <table className="sales-history-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Items</th>
            <th>Total Paid (₹)</th>
          </tr>
        </thead>
        <tbody>
          {sales.map((sale, index) => (
            <tr key={index}>
              <td>{new Date(sale.date).toLocaleString()}</td>
              <td>
                {sale.items
                  .map(item => `${item.name} (x${item.quantity})`)
                  .join(', ')}
              </td>
              <td>{sale.total.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SalesHistory;

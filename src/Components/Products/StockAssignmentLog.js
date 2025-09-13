import React from 'react';
import { useProduct } from '../../Context/ProductContext';
import VerticalSidebar from '../Sidebars/VerticalSidebar';

const StockAssignmentLog = () => {
  const { assignmentHistory } = useProduct();

  return (
    <VerticalSidebar>
    <h2 id="stockhistory-h">Stock Assignment History</h2>
    <div className="container mt-5">
     
      {assignmentHistory.length === 0 ? (
        <p>No assignments recorded yet.</p>
      ) : (
        <div className="table-container">
        <table className="table">
          <thead>
            <tr className="stockheader">
              <th>Product</th>
              <th>Quantity</th>
              <th>Salesman</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {assignmentHistory.map((record, index) => (
              <tr key={index}>
                <td>{record.productName}</td>
                <td>{record.quantityAssigned}</td>
                <td>{record.salemanName}</td>
                <td>{new Date(record.timestamp).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      )}
    </div>
    </VerticalSidebar>
  );
};

export default StockAssignmentLog;

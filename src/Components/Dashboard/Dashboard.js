import React, {useState} from 'react';
import {Link} from 'react-router-dom';
import VerticalSidebar from '../Sidebars/VerticalSidebar';
import { useProduct } from '../../Context/ProductContext';
import { useSaleman } from '../../Context/SalemanContext';
import './Dashboard.css';

function Dashboard(){
  const { totalStock,products,assignmentHistory} = useProduct();
  const {salemans} = useSaleman();
  const { SKUList } = useProduct();
  const skus = SKUList();

    const recentAssignments = [...assignmentHistory]
    .reverse() 
    .slice(0, 10);

return(
<VerticalSidebar>
  <div  className="p-4">
    <h1>Welcome to the Dashboard</h1>
    <div className="dashboardcontainer">
      <Link to="/productdashboard" className="mylink">
      <div className="totalcontainer">
        <p id="number">{products.length}</p>
    <p id="label"><i>Total No. of Products</i></p>
      </div>
      </Link>
      <Link to="/salemandashboard" className="mylink">
      <div className="totalcontainer">
        <p id="number">{salemans.length}</p>
        <p id="label"><i>Total No. of Salesmen</i></p>
      </div>
      </Link>
      <Link to="/productdashboard" className="mylink">
    <div className="totalcontainer">
    <p id="number">{totalStock}</p>
    <p id="label"><i>Total Stock</i></p>
    </div>
    </Link>
    </div>
    <h3 id="h-list">List of SKUs</h3>
    <div className="scrollable-table-container">
      <table className="sku-table">
        <thead>
          <tr>
            <th>#</th>
            <th>SKU</th>
          </tr>
        </thead>
        <tbody>
          {skus.map((sku, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{sku}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <h3 id="h-log-list">Recent Stock Assignments</h3>
    <div className="scrollable-table-container-log">
      {recentAssignments.length === 0 ? (
        <p>No recent assignments yet.</p>
      ) : (
        <table className="log-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Quantity</th>
              <th>Salesman</th>
              <th>Assigned At</th>
            </tr>
          </thead>
          <tbody>
            {recentAssignments.map((record, index) => (
              <tr key={index}>
                <td>{record.productName}</td>
                <td>{record.quantityAssigned}</td>
                <td>{record.salemanName}</td>
                <td>{new Date(record.timestamp).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  </div>
</VerticalSidebar>
    );
}

export default Dashboard;

import React from 'react';
import { Link } from 'react-router-dom';

function VerticalSidebar({ children }) {
  return (
    <div className="d-flex">
      <div className="bg-dark text-white p-3 vh-100" style={{ width: '200px' }}>
        <Link to="/homepage" className="navbar-brand d-flex align-items-center mb-5">
          <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#FFFFFF">
          <path d="M480-80q-11 0-21-3t-19-8L160-252q-19-11-29.5-29.5T120-322v-316q0-22 10.5-40.5T160-708l280-161q9-5 19-8t21-3q11 0 21 3t19 8l280 161q19 11 29.5 29.5T840-638v316q0 22-10.5 40.5T800-252L520-91q-9 5-19 8t-21 3ZM320-320v-120H200v118l240 139v-137H320Zm0-320h120v-137L200-638v118h120v-120Zm80 240h160v-160H400v160Zm240 80H520v137l240-139v-118H640v120Zm0-320v120h120v-118L520-777v137h120Z" />
          </svg>MyWarehouse</Link>
        <ul className="nav flex-column">
          <li className="nav-item">
            <Link to="/dashboard" className="nav-link text-white navlink">Dashboard</Link>
          </li>
          <li className="nav-item">
            <Link to="/productdashboard" className="nav-link text-white navlink">Products</Link>
          </li>
          <li className="nav-item">
            <Link to="/addproduct" className="nav-link text-white navlink">Add Product</Link>
          </li>
          <li className="nav-item">
            <Link to="/salemandashboard" className="nav-link text-white navlink">Salemen</Link>
          </li>
          <li className="nav-item">
            <Link to="/addsaleman" className="nav-link text-white navlink">Add Saleman</Link>
          </li>
          <li className="nav-item">
            <Link to="/storedashboard" className="nav-link text-white navlink">Stores</Link>
          </li>
          <li className="nav-item">
            <Link to="/addstore" className="nav-link text-white navlink">Add Stores</Link>
          </li>
           <li className="nav-item">
            <Link to="/stockassignmentlog" className="nav-link text-white navlink">Transaction Log</Link>
          </li>
          <li className="nav-item">
            <Link to="/homepage" className="nav-link text-white navlink">Logout</Link>
          </li>
        </ul>
      </div>

      <div className="flex-grow-1 p-4">
        {children}
      </div>
    </div>
  );
}

export default VerticalSidebar;

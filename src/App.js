import React from 'react';
import {BrowserRouter,Route,Routes,Link} from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import HomePage from './Components/Homepage/HomePage';
import Login from './Components/Login/Login';
import Dashboard from './Components/Dashboard/Dashboard';
import AddProduct from './Components/Products/AddProduct';
import ProductDashboard from './Components/Products/ProductDashboard'; 
import ProductInfo from './Components/Products/ProductInfo';
import ProductList from './Components/Products/ProductList';
import AddSaleman from './Components/Salesman/AddSaleMan';
import SalemanDashboard from './Components/Salesman/SalemanDashboard';
import SalemanStockAssignment from './Components/Salesman/SalemanStockAssignment';
import StockAssignmentLog from './Components/Products/StockAssignmentLog';
import AddStore from './Components/AffiliatedStores/AddStore';
import StoreDashboard from './Components/AffiliatedStores/StoreDashboard';
import StoreStockAssignment from './Components/AffiliatedStores/StoreStockAssignment';

function App() {


  return (
    <BrowserRouter>
      <Routes>
        <Route path="/homepage" element={<HomePage/>}/>
        <Route path="/login" element={<Login />} />
        <Route path="/productlist" element={<ProductList/>}/>
        <Route path="/addproduct" element={<AddProduct />}/>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path='/productdashboard' element={<ProductDashboard/>}/>
        <Route path="/productinfo/:index" element={<ProductInfo />} />
        <Route path="/addsaleman" element={<AddSaleman/>}/>
        <Route path="/salemandashboard" element={<SalemanDashboard/>}/>
        <Route path="/salemanstockassignment" element={<SalemanStockAssignment/>}/>
        <Route path="/stockassignmentlog" element={<StockAssignmentLog />} />
        <Route path="/addstore" element={<AddStore/>}/>
        <Route path="/storedashboard" element={<StoreDashboard/>}/>
        <Route path="/storestockassignment" element={<StoreStockAssignment/>}/>
      </Routes>
 </BrowserRouter>

  );
}

export default App;
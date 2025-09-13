import React, { useState } from 'react';
import {useNavigate} from 'react-router-dom';
import HorizontalSidebar from '../Sidebars/HorizontalSidebar';
import homebg from './homebg.jfif'; 
import './HomePage.css';
import Login from '../Login/Login';

function HomePage(){
    return (
     <HorizontalSidebar>
    <div className="hero">
        <h1>Warehouse Management System</h1>
    {/* <img src={homebg} alt="background" />  */}
    <Login/>
    </div>
 </HorizontalSidebar>
  );
}

export default HomePage;
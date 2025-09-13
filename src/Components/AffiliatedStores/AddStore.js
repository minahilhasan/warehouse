import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../Context/StoreContext';
import VerticalSidebar from '../Sidebars/VerticalSidebar';

function AddStore() {
  const { stores, setStores } = useStore(); 

  const [id, setid] = useState('');
  const [name, setName] = useState('');
  const [address, setAddress]=useState('');
  const [storeOwner, setstoreOwner]=useState('');
  const [payment, setPayment]=useState('');
  const [assignedStock,setAssignedStock]=useState([]);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!id.trim() ||!name.trim() || !address.trim()||!storeOwner.trim()) {
      alert('Please enter all the details');
      return;
    }

    alert(`The store: ${name} has been added`);

    const newStore= { id, name,address,storeOwner,payment,assignedStock };
    setStores([...stores, newStore]);

    setName('');
    setid('');
    setAddress('');
    setstoreOwner('');
    setPayment('');
    setAssignedStock(['']);
    navigate('/storedashboard');
  };

  return (
  <VerticalSidebar>
  <div className="mt-4">
    <h1> Add the details of your new store here</h1>
    <div className="storeform-wrapper">
      <form onSubmit={handleSubmit}>
        <h2>Add Store</h2><br />
        <label>ID:</label>
        <input className="mediuminput" type="text" value={id} onChange={(e) => setid(e.target.value)} placeholder="Enter ID" required />
        <label>Store's Name:</label>
        <input className="mediuminput" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Store's Name" required />
        <label className="mediumlabel">Owner's Name:</label>
        <input className="mediuminput" type="text" value={storeOwner} onChange={(e) => setstoreOwner(e.target.value)} placeholder="Owner's Name" required />
        <label>Address:</label>
        <textarea className="addressarea-add" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Enter your store address" required></textarea><br />
        <button type="submit" className="fs-5 mt-4 productbtn w-75">Submit</button>
      </form>
    </div>
  </div>
</VerticalSidebar>

  );
}

export default AddStore;

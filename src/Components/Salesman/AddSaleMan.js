import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSaleman } from '../../Context/SalemanContext';
import VerticalSidebar from '../Sidebars/VerticalSidebar';
import './Saleman.css';

function AddSaleman() {
  const { salemans, setSaleman } = useSaleman(); 

  const [id, setid] = useState('');
  const [name, setName] = useState('');
  const [assignedStock,setAssignedStock]=useState([]);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !id.trim()) {
      alert('Please enter all the details');
      return;
    }

    alert(`The saleman: ${name} has been added`);

    const newSaleman= { id, name };
    setSaleman([...salemans, newSaleman]);

    setName('');
    setid('');
    navigate('/salemandashboard');
  };

  return (
  <VerticalSidebar>
  <div className="mt-4">
    <h1> Add the details of your new salesman here </h1>
    <div className="sform-wrapper">
      <form onSubmit={handleSubmit}>
        <h2>Add Salesman</h2><br />
        <label>ID:</label>
        <input type="text" value={id} onChange={(e) => setid(e.target.value)} placeholder="Enter your saleman id" required /><br />
        <label>Name:</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter the name of the saleman" required /><br />
        <button type="submit" className="fs-5 mt-4 productbtn w-75">Submit</button>
      </form>
    </div>
  </div>
</VerticalSidebar>

  );
}

export default AddSaleman;

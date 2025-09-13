import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSaleman } from '../../Context/SalemanContext';
import VerticalSidebar from '../Sidebars/VerticalSidebar';
import './Saleman.css';

function SalemanDashboard() {
  const { salemans, setSaleman } = useSaleman();
  const [editingIndex, setEditingIndex] = useState(null);
  const [editName, setEditName] = useState('');
  const [editId, setEditId] = useState('');
  const navigate = useNavigate();

  const handleAssignToStore = (salesmanid, productSKU) => {
    navigate('/storestockassignment', {
      state: {
        salesmanid,
        productSKU
      }
    });
  };


  const startEditing = (index) => {
    const saleman = salemans[index];
    setEditName(saleman.name);
    setEditId(saleman.id);
    setEditingIndex(index);
  };

  const saveEdit = (e) => {
    e.preventDefault();

    if (!editName.trim() || !editId.trim()) {
      alert('Please fill all fields.');
      return;
    }

    const updatedSalemans = [...salemans];
    const oldSaleman = updatedSalemans[editingIndex];
    updatedSalemans[editingIndex] = {
      ...oldSaleman,
      name: editName,
      id: editId,
    };

    setSaleman(updatedSalemans);
    setEditingIndex(null);
    setEditName('');
    setEditId('');
  };

  const cancelEdit = () => {
    setEditingIndex(null);
    setEditName('');
    setEditId('');
  };

  const deleteSaleman = (index) => {
    const saleman = salemans[index];
    const confirmed = window.confirm(`Are you sure you want to delete "${saleman.name}"?`);

    if (confirmed) {
      const updatedSalemans = salemans.filter((_, i) => i !== index);
      setSaleman(updatedSalemans);
    }
  };

  return (
    <div>
      <VerticalSidebar>
        <h1>Salesman Dashboard</h1>

        {salemans.length === 0 ? (
          <p className="mt-5 ms-5 fs-5">No salemen found.</p>
        ) : (
          <div className="wholetable">
            <div className="stableheader">
              <span>ID</span>
              <span>Name</span>
              <span>Assigned Stock</span>
              <span id="actionlabel">Actions</span>
            </div>

            {salemans.map((saleman, index) => (
              <div key={index} style={{ marginBottom: '10px' }}>
                {editingIndex === index ? (
                  <form className="sform" onSubmit={saveEdit}>
                    <label className="slabel">ID:</label><input className="sinput" type="text" value={editId} onChange={(e) => setEditId(e.target.value)} placeholder="ID"/>
                    <label className="slabel">Name:</label><input  className="sinput" type="text" value={editName} onChange={(e) => setEditName(e.target.value)} placeholder="Name"/>
                    <button type="submit" className="salemanbtn">Save</button>
                    <button type="button" onClick={cancelEdit} className="salemanbtn  ms-2">Cancel</button>
                  </form>
                ) : (

            <div className="stablerow">
              <span className="stabledata">{saleman.id}</span>
              <span className="stabledata">{saleman.name}</span>
              <div className="stabledata">
              {saleman.assignedStock && saleman.assignedStock.length > 0 ? (
              <ul>
                {saleman.assignedStock.map((item, idx) => (
                <li key={idx}>
                SKU: {item.SKU} | Quantity: {item.quantity}
                <button onClick={() => handleAssignToStore(saleman.id, item.SKU)} className="salemanbtn ms-2">Sell</button>
          </li>
        ))}
      </ul>
    ) : (
      <span className="stabledata">No stock assigned</span>
    )}
  </div>
  <button onClick={() => startEditing(index)} className="salemanbtn">Edit</button>
  <button onClick={() => deleteSaleman(index)} className="salemanbtn">Delete</button>
</div>

                )}
              </div>
            ))}
          </div>
        )}
      </VerticalSidebar>
    </div>
  );
}

export default SalemanDashboard;

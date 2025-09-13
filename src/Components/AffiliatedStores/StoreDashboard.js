import React, { useState } from 'react';
import { useStore } from '../../Context/StoreContext';
import { useSaleman } from '../../Context/SalemanContext';
import { Link } from 'react-router-dom';
import VerticalSidebar from '../Sidebars/VerticalSidebar';

function StoreDashboard() {
  const { stores,setStores,assignStockToStore,recordStorePayment } = useStore();
  const { assignStockToSaleman } = useSaleman();
  const [editingIndex, setEditingIndex] = useState(null);
  const [editName, setEditName] = useState('');
  const [editId, setEditId] = useState('');
  const [editaddress,setEditAddress]=useState('');
  const [editstoreOwner, setEditstoreOwner]=useState('');

  

  const startEditing = (index) => {
    const store = stores[index];
    setEditName(store.name);
    setEditId(store.id);
    setEditAddress(store.address);
    setEditstoreOwner(store.storeOwner);
    setEditingIndex(index);
  };

  const saveEdit = (e) => {
    e.preventDefault();

    if (!editName.trim() || !editId.trim()||!editaddress.trim()||!editstoreOwner.trim()) {
      alert('Please fill all fields.');
      return;
    }

    const updatedStores = [...stores];
    const oldStore = updatedStores[editingIndex];
    updatedStores[editingIndex] = {
      ...oldStore,
      name: editName,
      id: editId,
      address:editaddress,
      storeOwner:editstoreOwner
    };

    setStores(updatedStores);
    setEditingIndex(null);
    setEditName('');
    setEditId('');
    setEditAddress('');
    setEditstoreOwner('');
  };

  const cancelEdit = () => {
    setEditingIndex(null);
    setEditName('');
    setEditId('');
    setEditAddress('');
    setEditstoreOwner('');
  };

  const deleteStore = (index) => {
    const store = stores[index];
    const confirmed = window.confirm(`Are you sure you want to delete "${store.name}"?`);

    if (confirmed) {
      const updatedStores = stores.filter((_, i) => i !== index);
      setStores(updatedStores);
    }
  };

  return (
    <div>
      <VerticalSidebar>
        <h1>Store Dashboard</h1>

        {stores.length === 0 ? (
          <p className="mt-5 ms-5 fs-5">No store found.</p>
        ) : (
          <div className="wholestoretable">
            <div className="storetableheader">
              <span>ID</span>
              <span>Name</span>
              <span>Address</span>
              <span>Store Owner</span>
              <span>Assigned Stock</span>
              <span>Price Paid</span>
              <span id="actionlabel">Actions</span>
            </div>

            {stores.map((store, index) => (
              <div key={index} style={{ marginBottom: '10px' }}>
                {editingIndex === index ? (
                  <form className="storeform" onSubmit={saveEdit}>
                    <label className="storelabel">ID:</label><input className="storeinput" type="text" value={editId} onChange={(e) => setEditId(e.target.value)} placeholder="ID"/>
                    <label className="storelabel">Name:</label><input  className="storeinput" type="text" value={editName} onChange={(e) => setEditName(e.target.value)} placeholder="Name"/>
                    <br/><label className="storelabel">Address:</label>
                    <textarea className="storeinput addressarea" value={editaddress} onChange={(e) => setEditAddress(e.target.value)} placeholder="Enter your store address" required></textarea>
                    <label className="storelabel">Owner's Name:</label>
                    <input  className="storeinput" type="text" value={editstoreOwner} onChange={(e) => setEditstoreOwner(e.target.value)} placeholder="Enter the name of owner" required />
                    <button type="submit" className="salemanbtn">Save</button>
                    <button type="button" onClick={cancelEdit} className="salemanbtn  ms-2">Cancel</button>
                  </form>
                ) : (
                  <div className="storetablerow">
                    <span className="storetabledata">{store.id}</span>
                    <span className="storetabledata">{store.name}</span>
                    <span className="storetabledata">{store.address}</span>
                    <span className="storetabledata">{store.storeOwner}</span>
                    <div className="storetabledata">
                        {store.assignedStock && store.assignedStock.length > 0 ? (
                        <>
                        <ul>
                          {store.assignedStock.map((item, idx) => (
                           <li key={idx}>
                          SKU: {item.SKU} | Quantity: {item.quantity}
                          </li>
                          ))}
                        </ul>
                    <div className="fw-bold mt-2">
                      Total Assigned: {store.assignedStock.reduce((acc, item) => acc + item.quantity, 0)}
                    </div>
                      </>
                  ) : (
                    <span>No stock assigned.</span>
                  )}
              </div>
              <div className="storetabledata">
                {Array.isArray(store.payment) && store.payment.length > 0 ? (
                   <>
                  <ul>
                  {store.payment.map((item, idx) => (
                  <li key={idx}>
                  Price: {item.price}
                 </li>
                ))}
              </ul>
    <div className="fw-bold mt-2">
      Total: Rs. {store.payment.reduce((acc, item) => acc + item.price, 0).toFixed(2)}
    </div>
  </>
) : (
  <span>No stock sold.</span>
)}

            </div>

                  <span className="storetabledata">
                    <button onClick={() => startEditing(index)} className="salemanbtn gap">Edit</button>
                    <button onClick={() => deleteStore(index)} className="salemanbtn">Delete</button>
                    </span>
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

export default StoreDashboard;
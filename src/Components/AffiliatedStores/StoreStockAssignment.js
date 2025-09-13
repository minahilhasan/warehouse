import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useProduct } from '../../Context/ProductContext';
import { useSaleman } from '../../Context/SalemanContext';
import { useStore } from '../../Context/StoreContext';
import VerticalSidebar from '../Sidebars/VerticalSidebar';

const StoreStockAssignment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { salesmanid, productSKU } = location.state || {};
  const { products, addAssignmentRecord } = useProduct();
  const { salemans, assignStockToSaleman } = useSaleman();
  const { stores,assignStockToStore,recordStorePayment } = useStore();

  const [selectedStoreId, setSelectedStoreId] = useState('');
  const [quantityToAssign, setQuantityToAssign] = useState(1);

  const saleman = salemans.find(s => s.id === salesmanid);
  const product = products.find(p => p.SKU === productSKU);
  const assignedProduct = saleman?.assignedStock?.find(item => item.SKU === productSKU);
  const maxQuantity = assignedProduct ? assignedProduct.quantity : 0;

  const handleAssign = () => {
    if (!saleman || !product || !selectedStoreId) {
      alert('Missing required information.');
      return;
    }

    if (quantityToAssign < 1 || quantityToAssign > maxQuantity) {
      alert(`Please enter a quantity between 1 and ${maxQuantity}`);
      return;
    }

    assignStockToSaleman(salesmanid, productSKU, -quantityToAssign);

    addAssignmentRecord({
      salesmanid,
      storeId: selectedStoreId,
      productSKU,
      quantity: quantityToAssign,
      date: new Date().toISOString()
    });

    alert(`Assigned ${quantityToAssign} of ${product.name} to store.`);
    const totalPrice = product.price * quantityToAssign;
    assignStockToStore(selectedStoreId, productSKU, quantityToAssign);
    recordStorePayment(selectedStoreId,productSKU,quantityToAssign,totalPrice);
    navigate(-1);
  };

  const goBack = () => {
    navigate(-1);
  };

  if (!salesmanid || !productSKU || !saleman || !product || !assignedProduct) {
    return (
      <VerticalSidebar>
        <h3>Invalid data. Please go back and try again.</h3>
        <button className="btn btn-secondary mt-3" onClick={goBack}>Back</button>
      </VerticalSidebar>
    );
  }

  return (
    <div>
      <VerticalSidebar>
        <h3 className="text-center mt-5">
          Assign {product.name} to Store
        </h3>

        <div className="d-flex flex-column align-items-center mt-5" style={{ gap: '1rem' }}>
          <div>
            <label className="fs-5 fw-bold me-2">Store:</label>
            <select
              className="form-select"
              value={selectedStoreId}
              onChange={(e) => setSelectedStoreId(e.target.value)}
            >
              <option value="">Select Store</option>
              {stores.map((store) => (
                <option key={store.id} value={store.id}>
                  {store.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="fs-5 fw-bold me-2">Quantity (Max: {maxQuantity}):</label>
            <input
              type="number"
              className="form-control"
              style={{ width: '150px' }}
              min={1}
              max={maxQuantity}
              value={quantityToAssign}
              onChange={(e) => setQuantityToAssign(Number(e.target.value))}
            />
          </div>
          <div>
            <button
              className="btn btn-success me-2"
              disabled={!selectedStoreId || quantityToAssign < 1 || quantityToAssign > maxQuantity}
              onClick={handleAssign}
            >
              Assign
            </button>
            <button className="btn btn-secondary" onClick={goBack}>Back</button>
          </div>
        </div>
      </VerticalSidebar>
    </div>
  );
};

export default StoreStockAssignment;

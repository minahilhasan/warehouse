import React, { useState } from 'react';
import { useLocation,useNavigate } from 'react-router-dom';
import { useProduct } from '../../Context/ProductContext';
import { useSaleman } from '../../Context/SalemanContext';
import HorizontalSidebar from '../Sidebars/HorizontalSidebar';
import './Saleman.css';

const AssignStock = () => {
  const location = useLocation();
  const navigate=useNavigate();
  const { productSKU, quantity } = location.state || {}; 

  const { products, deductProductStock,addAssignmentRecord } = useProduct();
  const { salemans, assignStockToSaleman } = useSaleman();

  const [selectedSalemanId, setSelectedSalemanId] = useState('');

  const product = products.find(p => p.SKU === productSKU);

  const handleAssign = () => {
    if (!product) {
      alert('Invalid product');
      return;
    }
    if (quantity > product.stock) {
      alert('Not enough stock available');
      return;
    }
    if (!selectedSalemanId) {
      alert('Please select a salesman');
      return;
    }

    deductProductStock(product.SKU, quantity);
    assignStockToSaleman(selectedSalemanId, product.SKU, quantity);

    alert(`Assigned ${quantity} of ${product.name} to salesman.`);

    const saleman = salemans.find(s => s.id === selectedSalemanId);

    addAssignmentRecord({
      productName: product.name,
      quantityAssigned: quantity,
      salemanName: saleman?.name || 'Unknown',
      timestamp: new Date().toISOString()
});
    navigate(-1);
  };

  const goBack=()=>{
     navigate(-1);
  };

  if (!productSKU || !quantity) {
    return (
      <HorizontalSidebar>
        <h3>Invalid product or quantity. Please go back and try again.</h3>
      </HorizontalSidebar>
    );
  }

  return (
    <div>
      <HorizontalSidebar>
        <h3 className="text-center mt-5">
          Assign {quantity} of {product?.name} to Salesman
        </h3>

 <div className="d-flex justify-content-center align-items-center mt-5">
  <label className="me-2 fs-5 fw-bold">Salesman:</label>
  <select
    className="form-select w-auto fs-6"
    onChange={e => setSelectedSalemanId(e.target.value)}
    value={selectedSalemanId}
  >
    <option value="">Select Salesman</option>
    {salemans.map(s => (
      <option key={s.id} value={s.id}>
        {s.name}
      </option>
    ))}
  </select>
  <button className="ms-2 salemanbtn" onClick={handleAssign} disabled={!selectedSalemanId}>Assign</button><br/>
  <button className="ms-2 salemanbtn" onClick={goBack}>Back</button>
</div>


        
      </HorizontalSidebar>
    </div>
  );
};

export default AssignStock;




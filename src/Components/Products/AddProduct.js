import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProduct } from '../../Context/ProductContext';
import productCategories from "./../Categories";
import VerticalSidebar from '../Sidebars/VerticalSidebar';

function AddProduct() {
  const { products, setProducts } = useProduct(); 

  const [name, setName] = useState('');
  const [SKU, setSKU] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [Selectedcategory, setSelectedCategory] =useState('');

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !SKU.trim() || !price.trim() || !stock.trim()||!Selectedcategory.trim()) {
      alert('Please enter all the details');
      return;
    }

    alert(`The product: ${name} has been added`);

    const newProduct = { name, SKU, price, stock,Selectedcategory };
    setProducts([...products, newProduct]);

    setName('');
    setSKU('');
    setPrice('');
    setStock('');
    setSelectedCategory('');
    navigate('/productdashboard');
  };

  return (
  <VerticalSidebar>
  <div className="mt-4">
    <h1> Add the details of your new product here </h1>
    <div className="form-wrapper">
      <form onSubmit={handleSubmit}>
        <h2>Add Product</h2><br />
        <label>Name:</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your product name" required /><br />
        <label>SKU:</label>
        <input className="smallinput" type="text" value={SKU} onChange={(e) => setSKU(e.target.value)} placeholder="Enter ID" required />
        <label>Category:</label>
        <select className="rounded cate-field smallinput" value={Selectedcategory} onChange={(e) => setSelectedCategory(e.target.value)}>
          <option value="" disabled>-Category-</option>
          {productCategories.map((category) => (
            <option key={category.id} value={category.name}>
              {category.name}
            </option>
          ))}
        </select><br />
        <label>Price:</label>
        <input className="smallinput" type="number" min="0" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Enter Price" required />
        <label>Stock:</label>
        <input className="smallinput" type="number" min="0" value={stock} onChange={(e) => setStock(e.target.value)} placeholder="Enter Stock" required /><br />
        <button type="submit" className="fs-5 mt-4 productbtn w-75">Submit</button>
      </form>
    </div>
  </div>
</VerticalSidebar>

  );
}

export default AddProduct;

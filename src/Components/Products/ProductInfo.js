import React, { useState } from 'react';
import { useProduct } from '../../Context/ProductContext';
import { useNavigate, useParams } from 'react-router-dom';
import productCategories from "./../Categories";
import VerticalSidebar from '../Sidebars/VerticalSidebar';
import './Product.css';


function ProductInfo() {
  const { index } = useParams();
  const navigate = useNavigate();

  const { products, setProducts } = useProduct();
  const product = products[parseInt(index)];

  const [editingIndex, setEditingIndex] = useState(null);
  const [editName, setEditName] = useState('');
  const [editSKU, setEditSKU] = useState('');
  const [editPrice, setEditPrice] = useState('');
  const [editStock, setEditStock] = useState('');
  const [editSelectedcategory,setEditSelectedCategory]=useState();


  const startEditing = (index) => {
    const product = products[index];
    setEditingIndex(index);
    setEditName(product.name);
    setEditSKU(product.SKU);
    setEditPrice(product.price);
    setEditStock(product.stock);
    setEditSelectedCategory(product.Selectedcategory);
  };

  const saveEdit = (e) => {
    e.preventDefault();
    if (!editName.trim() || !editSKU.trim() || !editPrice.trim() || !editStock.trim()||!editSelectedcategory.trim()) {
      alert('Please enter all required fields.');
      return;
    }

    const updatedProducts = [...products];
    updatedProducts[editingIndex] = {
      name: editName,
      SKU: editSKU,
      price: editPrice,
      stock: editStock,
      Selectedcategory:editSelectedcategory
    };

    setProducts(updatedProducts);
    setEditingIndex(null);
  };

  const cancelEdit = () => {
    setEditingIndex(null);
  };

  const deleteProduct = () => {
    const ProductIndex = parseInt(index);

    if (isNaN(ProductIndex) || ProductIndex < 0 || ProductIndex >= products.length) {
      alert('Invalid product index.');
    }

    const confirmed = window.confirm(`Are you sure you want to delete "${product.name}"?`);

    if (confirmed) {
      const updatedProducts = [...products];
      updatedProducts.splice(ProductIndex, 1); 
      setProducts(updatedProducts);
      navigate('/productdashboard'); 
    }
  };

  return (

    !product ? (
      <div>
        <p>Product not found.</p>
        <button onClick={() => navigate(-1)}>Go Back</button>
      </div>
    ) : (
      
      <div>
        {editingIndex === index ? (
           <VerticalSidebar>
          <div className="mt-4">
            <h1> Edit the details of your product here </h1>
            <div className="form-wrapper">
          <form onSubmit={saveEdit}>
              <h2>Edit Form</h2>
              <label>Name:</label>
              <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)}  placeholder="Enter your product name"required/><br />
              <label>SKU:</label>
              <input className="smallinput" type="text" value={editSKU} onChange={(e) => setEditSKU(e.target.value)} placeholder="Enter your product SKU"required />
              <label>Category:</label>
              <select className="rounded cate-field smallinput" value={editSelectedcategory} onChange={(e) => setEditSelectedCategory(e.target.value)}>
              {productCategories.map((category) => (
               <option key={category.id} value={category.id}>
               {category.name}
              </option>
              ))}</select><br/>
              <label>Price:</label>
              <input className="smallinput" type="number" value={editPrice} onChange={(e) => setEditPrice(e.target.value)} placeholder="Enter your product price"required />
              <label>Stock:</label>
              <input className="smallinput" type="number" value={editStock} onChange={(e) => setEditStock(e.target.value)} placeholder="Enter the amount of stock you have available" required /><br />
                <button type="submit" className="fs-5 mt-4 productbtn w-25 editformbtn">Save</button>
                <button type="button" className="fs-5 mt-4 productbtn w-25 editformbtn" onClick={cancelEdit}>Cancel</button>
          </form>
          </div>
          </div>
          </VerticalSidebar>
        ) : (
          <div>
            <VerticalSidebar>
            <h1> Product Details</h1>
            <div class="detailscard">
            <p><strong>Name:</strong> {product.name}</p>
            <p><strong>SKU:</strong> {product.SKU}</p>
            <p><strong>Price:</strong> {product.price}</p>
            <p><strong>Stock:</strong> {product.stock}</p>
            <p><strong>Category:</strong> {product.Selectedcategory}</p>
            <div>
              <button onClick={() => startEditing(index)} className="fs-5 mt-4 productbtn w-25 changebtn">Edit</button>
              <button onClick={() => deleteProduct()} className="fs-5 mt-4 productbtn w-25 changebtn">Delete</button>
              <button onClick={() => navigate(-1)} className="fs-5 mt-4 productbtn w-50 backbtn">Back</button>
            </div>
            </div>
            </VerticalSidebar>
          </div>
        )}
      </div>
    )
 
  );
}

export default ProductInfo;

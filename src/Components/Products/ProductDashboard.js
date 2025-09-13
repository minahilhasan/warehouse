import React, { useState } from 'react';
import { useProduct } from '../../Context/ProductContext';
import { Link } from 'react-router-dom';
import productCategories from "./../Categories";
import VerticalSidebar from '../Sidebars/VerticalSidebar';
import { useDebounce } from '../DebounceSearch'; 

function ProductDashboard() {
  const { products, setProducts } = useProduct();
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');
  

   const debouncedSearchTerm = useDebounce(searchTerm, 500); 

let filteredProducts = products
    .filter(product => {
      const matchesCategory = selectedCategory
        ? product.Selectedcategory === selectedCategory
        : true;

      const lowerSearch = debouncedSearchTerm.toLowerCase();
      const matchesSearch = !debouncedSearchTerm || (
        product.name.toLowerCase().includes(lowerSearch) ||
        product.SKU.toLowerCase().includes(lowerSearch)
      );
          return matchesCategory && matchesSearch;
    });

   if (sortField) {
  filteredProducts = filteredProducts.sort((a, b) => {
    let aVal = a[sortField];
    let bVal = b[sortField];

    if (sortField === 'price' || sortField === 'stock') {
      aVal = Number(aVal);
      bVal = Number(bVal);
    }

    if (typeof aVal === 'string' && typeof bVal === 'string') {
      return sortOrder === 'asc'
        ? aVal.localeCompare(bVal)
        : bVal.localeCompare(aVal);
    }

    return sortOrder === 'asc'
      ? aVal - bVal
      : bVal - aVal;
  });
}
  return (
    <div>
      <VerticalSidebar>
      <h1>Products</h1>
      <div className="topbar">
                <div className="filter">
          <label>Filter by Category: </label>
          <select
            className="categoryFilter"
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
          >
            <option value="" style={{ color: '#888' }}>
              -- Select a Category --
            </option>
            {productCategories.map(category => (
              <option key={category.id} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
        </div>


        <div className="search">
          <label>Search: </label>
          <input
            type="text"
            placeholder="Search by name or SKU"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="sort">
  <label>Sort by: </label>
  <select
    value={sortField}
    onChange={(e) => setSortField(e.target.value)}
  >
    <option value="">-- Select --</option>
    <option value="name">Name</option>
    <option value="SKU">SKU</option>
    <option value="price">Price</option>
    <option value="stock">Stock</option>
  </select>

  <select
    value={sortOrder}
    onChange={(e) => setSortOrder(e.target.value)}
  >
    <option value="asc">Ascending</option>
    <option value="desc">Descending</option>
  </select>
</div>
      </div>


      {filteredProducts.length === 0 ? (
        <p className="mt-5 ms-5 fs-5">No products found for this category.</p>
      ) : (
        <div className="ptablecontainer">
          <div className="ptableheader">
            <span className="ptablelabel">Name</span>
            <span className="ptablelabel">SKU</span>
            <span className="ptablelabel">Price</span>
            <span className="ptablelabel">Stock</span>
            <span className="ptablelabel">Action</span>
          </div>

          {filteredProducts.map((product, index) => (
            <div key={index} className="ptablerow" style={{ color: product.stock < 10 ? 'red' : 'inherit' }}>
                <span className="ptabledata">{product.name}</span>
                <span className="ptabledata">{product.SKU}</span>
                <span className="ptabledata">{product.price}</span>
                <span className="ptabledata">{product.stock}</span>
              <span className="ptabledata">
                <Link to={`/productinfo/${index}`}>
                  <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#00000">
                    <path d="m298-262-56-56 121-122H80v-80h283L242-642l56-56 218 218-218 218Zm222-18v-80h360v80H520Zm0-320v-80h360v80H520Zm120 160v-80h240v80H640Z" />
                  </svg>
                </Link>   
              </span>
            </div>
          ))}
        </div>
      )}
       </VerticalSidebar>
    </div>
  );
}

export default ProductDashboard;

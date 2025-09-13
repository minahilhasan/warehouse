import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProduct } from '../../Context/ProductContext';
import productCategories from './../Categories';
import HorizontalSidebar from '../Sidebars/HorizontalSidebar';
import { useDebounce } from '../DebounceSearch'; 
import './Product.css';

function ProductList() {
  const { products } = useProduct();
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [amounts, setAmounts] = useState({}); 
  const [sortField, setSortField] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1); 
  const itemsPerPage = 8;
  const pageLimit = 10;
  const navigate = useNavigate();

  const debouncedSearchTerm = useDebounce(searchTerm, 500); 

  const handleAmountChange = (sku, value) => {
    setAmounts(prev => ({
      ...prev,
      [sku]: value,
    }));
  };

  const handleBuy = (sku) => {
    const numericAmount = Number(amounts[sku]);
    if (!numericAmount || numericAmount <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    navigate('/salemanstockassignment', {
      state: { productSKU: sku, quantity: numericAmount }
    });
  };


  let filteredProducts = products
    .filter(product => product.stock > 0)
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

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);

  const getPaginationRange = () => {
    const start = Math.floor((currentPage - 1) / pageLimit) * pageLimit + 1;
    const end = Math.min(start + pageLimit - 1, totalPages);
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  };

  return (
    <div>
      <HorizontalSidebar>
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
        <div>
          {filteredProducts.length === 0 ? (
            <p>No products found.</p>
          ) : (
            <div className="cardscontainer">
              {currentItems.map(product => (
                <div key={product.SKU} className="productcard">
                  <h2>{product.name}</h2>
                  <span className="listlabel">SKU:</span> {product.SKU}<br />
                  <span className="listlabel">Price:</span> {product.price}<br />
                  <input id="amountinput" type="number" min="0" placeholder="Quantity" value={amounts[product.SKU] || ''}
                    onChange={e => handleAmountChange(product.SKU, e.target.value)}
                  /><br />
                  <button id="buybutton" onClick={() => handleBuy(product.SKU)}>
                    Buy
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

              <div className="pagination-controls" style={{ marginTop: '20px', textAlign: 'center' }}>
                <button
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                >
                  Prev
                </button>

                {getPaginationRange().map(page => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    style={{
                      margin: '0 5px',
                      padding: '5px 10px',
                      background: currentPage === page ? '#717477ff' : '#fff',
                      color: currentPage === page ? '#fff' : '#000',
                      border: '1px solid #ccc',
                      cursor: 'pointer'
                    }}
                  >
                    {page}
                  </button>
                ))}

                <button
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </div>
      </HorizontalSidebar>
    </div>
  );
}

export default ProductList;


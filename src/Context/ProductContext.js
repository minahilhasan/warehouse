import React, { createContext, useState, useContext, useEffect} from 'react';

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [totalStock,setTotalStock]=useState(0);
  const[assignmentHistory,setAssignmentHistory]=useState([]);
  
  const deductProductStock = (productSKU, quantity) => {
    setProducts(prev =>
      prev.map(product =>
        product.SKU === productSKU? { ...product, stock: product.stock - quantity }: product
      )
    );
  };

    const addAssignmentRecord = (record) => {
    setAssignmentHistory(prev => [...prev, record]);
  };

  const CalculateTotalStock = () => {
    const total = products.reduce((acc, product) => parseInt(acc) + parseInt(product.stock), 0);
    setTotalStock(total);
  };

  const SKUList=()=>{
    return products.map(product => product.SKU);
  };
    
    useEffect(() => {
    CalculateTotalStock();
  }, [products]);


  return (
    <ProductContext.Provider value={{ products, setProducts, deductProductStock,totalStock,CalculateTotalStock,SKUList, assignmentHistory,setAssignmentHistory,addAssignmentRecord }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProduct = () => useContext(ProductContext);
import React, { createContext, useState, useContext } from 'react';

const SalemanContext = createContext();

export const SalemanProvider = ({ children }) => {
  const [salemans, setSaleman] = useState([]);

  const assignStockToSaleman = (salemanId, productSKU, quantity) => {
  setSaleman(prev =>
    prev.map(s => {
      if (s.id !== salemanId) return s;

      const existing = s.assignedStock?.find(item => item.SKU === productSKU);

      let updatedStock;
      if (existing) {
        updatedStock = s.assignedStock.map(item =>
          item.SKU === productSKU
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        updatedStock = [...(s.assignedStock || []), { SKU: productSKU, quantity }];
      }

      return { ...s, assignedStock: updatedStock };
    })
  );
};


  return (
    <SalemanContext.Provider value={{ salemans, setSaleman, assignStockToSaleman}}>
      {children}
    </SalemanContext.Provider>
  );
};

export const useSaleman = () => useContext(SalemanContext);
import React, { createContext, useState, useContext } from 'react';

export const StoreContext = createContext();

export const StoreProvider = ({ children }) => {
const [stores, setStores] = useState([]);
const assignStockToStore = (storeId, productSKU, quantity) => {
  setStores(prev =>
    prev.map(store => {
      if (store.id !== storeId) return store;

      const existing = store.assignedStock?.find(item => item.SKU === productSKU);
      let updatedStock;
      if (existing) {
        updatedStock = store.assignedStock.map(item =>
          item.SKU === productSKU
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        updatedStock = [...(store.assignedStock || []), { SKU: productSKU, quantity }];
      }

      return { ...store, assignedStock: updatedStock };
    })
  );
};

const recordStorePayment = (storeId, productSKU, quantity, price) => {
  setStores(prev =>
    prev.map(store => {
      if (store.id !== storeId) return store;

      const paymentArray = Array.isArray(store.payment) ? store.payment : []; 

      const existing = paymentArray.find(item => item.SKU === productSKU);
      let updatedPayments;
      if (existing) {
        updatedPayments = paymentArray.map(item =>
          item.SKU === productSKU
            ? {
                ...item,
                quantity: item.quantity + quantity,
                price: item.price + price
              }
            : item
        );
      } else {
        updatedPayments = [...paymentArray, { SKU: productSKU, quantity, price }];
      }

      return { ...store, payment: updatedPayments };
    })
  );
};


  return (
    <StoreContext.Provider value={{stores,setStores,assignStockToStore,recordStorePayment}}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => useContext(StoreContext);

// src/context/QuotationContext.js
import React, { createContext, useContext, useState } from 'react';

const QuotationContext = createContext();

export const useQuotation = () => {
  const context = useContext(QuotationContext);
  if (!context) {
    throw new Error('useQuotation must be used within a QuotationProvider');
  }
  return context;
};

export const QuotationProvider = ({ children }) => {
  const [quotationItems, setQuotationItems] = useState([]);

  const addToQuotation = (product, quantity = 1, selectedColor, selectedSize) => {
    // Check if product already exists in quotation
    const existingItemIndex = quotationItems.findIndex(
      item => item.id === product.id && 
              item.selectedColor === selectedColor && 
              item.selectedSize === selectedSize
    );

    if (existingItemIndex >= 0) {
      // Update quantity if product already exists
      const updatedItems = [...quotationItems];
      updatedItems[existingItemIndex].quantity += quantity;
      setQuotationItems(updatedItems);
    } else {
      // Add new product to quotation
      setQuotationItems(prevItems => [
        ...prevItems,
        {
          ...product,
          quantity,
          selectedColor,
          selectedSize,
          quotationId: Date.now() // Unique ID for quotation item
        }
      ]);
    }
  };

  const updateQuantity = (quotationId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromQuotation(quotationId);
      return;
    }

    setQuotationItems(prevItems =>
      prevItems.map(item =>
        item.quotationId === quotationId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeFromQuotation = (quotationId) => {
    setQuotationItems(prevItems =>
      prevItems.filter(item => item.quotationId !== quotationId)
    );
  };

  const clearQuotation = () => {
    setQuotationItems([]);
  };

  const value = {
    quotationItems,
    addToQuotation,
    updateQuantity,
    removeFromQuotation,
    clearQuotation
  };

  return (
    <QuotationContext.Provider value={value}>
      {children}
    </QuotationContext.Provider>
  );
};
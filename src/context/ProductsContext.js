import React, { createContext, useContext, useMemo } from 'react';

const ProductsContext = createContext([]);

const mockProducts = [
  { id: 1, name: 'Wireless Headphones', price: 99.99, description: 'High-quality wireless headphones with noise cancellation', image: 'https://via.placeholder.com/300x300', category: 'Electronics' },
  { id: 2, name: 'Smart Watch', price: 199.99, description: 'Feature-rich smartwatch with health tracking', image: 'https://via.placeholder.com/300x300', category: 'Electronics' },
  { id: 3, name: 'Sneakers', price: 79.99, description: 'Comfortable and stylish sneakers for everyday wear', image: 'https://via.placeholder.com/300x300', category: 'Fashion' },
  { id: 4, name: 'Coffee Maker', price: 59.99, description: 'Brew the perfect cup every time', image: 'https://via.placeholder.com/300x300', category: 'Home & Living' }
];

export function ProductsProvider({ children }) {
  const value = useMemo(() => mockProducts, []);
  return (
    <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>
  );
}

export function useProducts() {
  return useContext(ProductsContext);
}

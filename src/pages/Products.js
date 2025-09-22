import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Products.css';
import { useProducts } from '../context/ProductsContext';
import { useCart } from '../context/CartContext';

const Products = () => {
  const [categoryFilter, setCategoryFilter] = useState('all');
  const products = useProducts();
  const { addItem } = useCart();
  
  const filteredProducts = categoryFilter === 'all' 
    ? products 
    : products.filter(product => product.category === categoryFilter);

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>Our Products</h1>
        <div className="filter-section">
          <label htmlFor="category-filter">Filter by Category: </label>
          <select 
            id="category-filter" 
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="all">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
            <option value="Home & Living">Home & Living</option>
          </select>
        </div>
      </div>
      
      <div className="products-grid">
        {filteredProducts.map((product) => (
          <div key={product.id} className="product-card">
            <Link to={`/products/${product.id}`}>
              <img src={product.image} alt={product.name} />
            </Link>
            <div className="product-info">
              <h3>{product.name}</h3>
              <p className="price">${product.price.toFixed(2)}</p>
              <p className="description">{product.description}</p>
              <button className="add-to-cart" onClick={() => addItem(product, 1)}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;

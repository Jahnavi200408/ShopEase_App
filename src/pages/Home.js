import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to ShopEase</h1>
          <p>Discover amazing products at great prices</p>
          <Link to="/products" className="cta-button">
            Shop Now
          </Link>
        </div>
      </section>
      
      <section className="featured-categories">
        <h2>Shop by Category</h2>
        <div className="categories-grid">
          <div className="category-card">
            <img src="https://via.placeholder.com/300x200" alt="Electronics" />
            <h3>Electronics</h3>
          </div>
          <div className="category-card">
            <img src="https://via.placeholder.com/300x200" alt="Fashion" />
            <h3>Fashion</h3>
          </div>
          <div className="category-card">
            <img src="https://via.placeholder.com/300x200" alt="Home & Living" />
            <h3>Home & Living</h3>
          </div>
        </div>
      </section>
      
      <section className="featured-products">
        <h2>Featured Products</h2>
        <div className="products-grid">
          {/* Product cards will be mapped here */}
          <div className="product-card">
            <img src="https://via.placeholder.com/200" alt="Product 1" />
            <h3>Product 1</h3>
            <p>$99.99</p>
            <button className="add-to-cart">Add to Cart</button>
          </div>
          {/* More product cards will be added dynamically */}
        </div>
      </section>
    </div>
  );
};

export default Home;

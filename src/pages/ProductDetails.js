import React, { useMemo, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import '../styles/ProductDetails.css';
import { useProducts } from '../context/ProductsContext';
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const products = useProducts();
  const { addItem } = useCart();

  const product = useMemo(() => products.find(p => String(p.id) === String(id)), [products, id]);

  if (!product) {
    return (
      <div className="container" style={{ padding: '2rem 0' }}>
        <p>Product not found.</p>
        <Link to="/products" style={{ color: 'var(--primary-color)' }}>Back to Products</Link>
      </div>
    );
  }

  // Build a simple gallery using the base image with tints (placeholder demo)
  const images = [
    product.image,
    product.image,
    product.image,
    product.image
  ];

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };
  const handleAddToCart = () => {
    addItem(product, quantity);
    navigate('/cart');
  };

  return (
    <div className="product-details">
      <div className="breadcrumb">
        <Link to="/">Home</Link> &gt; <Link to="/products">Products</Link> &gt; {product.name}
      </div>
      
      <div className="product-container">
        <div className="product-gallery">
          <div className="main-image">
            <img src={images[selectedImage]} alt={product.name} />
          </div>
          <div className="thumbnail-container">
            {images.map((image, index) => (
              <img 
                key={index}
                src={image} 
                alt={`${product.name} view ${index + 1}`}
                className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                onClick={() => setSelectedImage(index)}
              />
            ))}
          </div>
        </div>
        
        <div className="product-info">
          <h1>{product.name}</h1>
          
          <div className="product-rating">
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={i < 4 ? 'star filled' : 'star'}>
                  {i < 4 ? '★' : '☆'}
                </span>
              ))}
            </div>
            <span className="review-count">(128 reviews)</span>
          </div>
          
          <p className="price">${product.price.toFixed(2)}</p>
          
          <p className="description">{product.description}</p>
          
          <div className="features">
            <h3>Features:</h3>
            <ul>
              {['Great build quality', 'Fast shipping', '1-year warranty'].map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>
          
          <div className="add-to-cart-section">
            <div className="quantity-selector">
              <button onClick={() => handleQuantityChange(-1)}>-</button>
              <span>{quantity}</span>
              <button onClick={() => handleQuantityChange(1)}>+</button>
            </div>
            
            <button className="add-to-cart-button" onClick={handleAddToCart}>
              Add to Cart - ${(product.price * quantity).toFixed(2)}
            </button>
          </div>
          
          <div className="product-meta">
            <p><strong>Category:</strong> {product.category}</p>
            <p><strong>Availability:</strong> In Stock</p>
          </div>
        </div>
      </div>
      
      <div className="product-tabs">
        <div className="tab active">Description</div>
        <div className="tab">Specifications</div>
        <div className="tab">Reviews (128)</div>
      </div>
      
      <div className="tab-content">
        <h3>Product Description</h3>
        <p>{product.description}</p>
        <p>Experience crystal-clear sound quality with our premium wireless headphones. The ergonomic design ensures maximum comfort even during extended listening sessions. With a long-lasting battery life, you can enjoy your favorite music all day long.</p>
      </div>
    </div>
  );
};

export default ProductDetails;

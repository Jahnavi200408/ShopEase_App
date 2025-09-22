import React from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa';
import { useState } from 'react';
import '../styles/Navbar.css';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { items } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const cartCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          ShopEase
        </Link>
        
        <div className="menu-icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <i className={isMenuOpen ? 'fas fa-times' : 'fas fa-bars'} />
        </div>
        
        <ul className={isMenuOpen ? 'nav-menu active' : 'nav-menu'}>
          <li className="nav-item">
            <Link to="/" className="nav-links" onClick={() => setIsMenuOpen(false)}>
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/products" className="nav-links" onClick={() => setIsMenuOpen(false)}>
              Products
            </Link>
          </li>
          {isAuthenticated && user?.role === 'admin' && (
            <li className="nav-item">
              <Link to="/admin" className="nav-links" onClick={() => setIsMenuOpen(false)}>
                Admin
              </Link>
            </li>
          )}
          <li className="nav-item">
            <Link to="/cart" className="nav-links nav-links-cart" onClick={() => setIsMenuOpen(false)}>
              <FaShoppingCart />
              <span className="cart-count">{cartCount}</span>
            </Link>
          </li>
          {!isAuthenticated ? (
            <li className="nav-item">
              <Link to="/login" className="nav-links" onClick={() => setIsMenuOpen(false)}>
                Login
              </Link>
            </li>
          ) : (
            <li className="nav-item">
              <button className="nav-links" onClick={() => { logout(); setIsMenuOpen(false); }}>
                Logout {user?.name ? `(${user.name})` : ''}
              </button>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header: React.FC = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="header">
      <nav className="navbar">
        <div className="container">
          <Link to="/" className="nav-brand">
            <div className="logo">
              <div className="logo-icon">
                <span className="color-block orange"></span>
                <span className="color-block blue"></span>
                <span className="color-block pink"></span>
                <span className="color-block green"></span>
              </div>
            </div>
            <span className="brand-text">Swastik Prefab Pvt. Ltd.</span>
          </Link>

          <button className="mobile-menu-toggle" onClick={toggleMobileMenu}>
            ☰
          </button>

          <ul className={`nav-menu ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
            <li><Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>🏠 HOME</Link></li>
            <li><Link to="/about" className={`nav-link ${isActive('/about') ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>ABOUT US</Link></li>
            <li><Link to="/projects" className={`nav-link ${isActive('/projects') ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>PROJECTS</Link></li>
            <li><Link to="/services" className={`nav-link ${isActive('/services') ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>SERVICES</Link></li>
            <li><Link to="/contact" className={`nav-link ${isActive('/contact') ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>CONTACT</Link></li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;
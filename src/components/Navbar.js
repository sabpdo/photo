import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <>
      <div className={`menu-text ${menuOpen ? 'open' : ''}`} onClick={toggleMenu}>
        Menu
      </div>

      {/* Full-screen menu overlay */}
      <div className={`menu-overlay ${menuOpen ? 'open' : ''}`}>
        <div className="header">
          <NavLink to="/" className="logo" onClick={toggleMenu}>
            Sabrina Do Photography
          </NavLink>
        </div>
        <nav className="menu-links">
          <div className="menu-links-container">
            <NavLink to="/portfolio" className="portfolio-link" onClick={toggleMenu}>
              Portfolio
            </NavLink>
            <NavLink to="/about" className="about-link" onClick={toggleMenu}>
              About Me
            </NavLink>
          </div>
        </nav>
      </div>
    </>
  );
};

export default Navbar;

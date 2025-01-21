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
      <button className="menu-button" onClick={toggleMenu}>
        Menu
      </button>

      {/* Full-screen menu overlay */}
      <div className={`menu-overlay ${menuOpen ? 'open' : ''}`}>
        <button className="close-button" onClick={toggleMenu}>
          Close
        </button>
        <nav className="menu-links">
          <NavLink to="/" onClick={toggleMenu}>
            Home
          </NavLink>
          <NavLink to="/about" onClick={toggleMenu}>
            About Us
          </NavLink>
          <NavLink to="/portfolio" onClick={toggleMenu}>
            Portfolio
          </NavLink>
          <NavLink to="/contact" onClick={toggleMenu}>
            Contact
          </NavLink>
        </nav>
      </div>
    </>
  );
};

export default Navbar;

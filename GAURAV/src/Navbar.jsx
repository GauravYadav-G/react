import React, { useState } from 'react';
import './Navbar.css';

// =========================================================
// INTERVIEW TIP: React Router `<Link>` Component
// In an SPA (Single Page Application), we NEVER use standard HTML 
// `<a href="...">` elements for internal navigation! 
// Standard links force the browser to communicate with the server and 
// fully RELOAD the window (screen flashing).
// Instead, `<Link to="..."/>` tells React Router to magically swap 
// the components in the browser instantly without any loading screen!
// =========================================================
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* --- OLD WAY: Anchor Hash Links ---
        <div className="navbar-logo">
          MyApp.
        </div>
        ---------------------------------- */}

        {/* --- NEW WAY: React Router Link Component --- */}
        <Link to="/" className="navbar-logo" style={{ textDecoration: 'none' }}>
          MyApp.
        </Link>


        <ul className="navbar-links desktop-only">
          {/* --- OLD WAY: Standard HTML Anchor Links ---
          <li><a href="#home">Home</a></li>
          <li><a href="#tours">Tours</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
          ------------------------------------------ */}

          {/* --- NEW WAY: React Router Links --- */}
          <li><Link to="/">Home</Link></li>
          <li><Link to="/tours">Tours</Link></li>
          {/* We haven't built these pages yet, but we'll link them to / just for now */}
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/support">Support</Link></li>
          <li><Link to="/Special_Support">Special_Support</Link></li>
          <li className="nav-highlight"><Link to="/interview-prep">🔥 Interview Prep</Link></li>
        </ul>

        <button className="mobile-menu-btn" onClick={toggleMenu}>
          {isOpen ? 'Close ✕' : 'Menu ☰'}
        </button>
      </div>

      {isOpen && (
        <div className="mobile-menu">
          {/* --- OLD WAY: Mobile Standard Anchor Links ---
          <ul className="navbar-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#tours">Tours</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          --------------------------------------------- */}

          {/* --- NEW WAY: Mobile React Router Links --- */}
          <ul className="navbar-links">
            {/* Notice we call toggleMenu when you click a link on mobile to auto-close the menu! */}
            <li><Link to="/" onClick={toggleMenu}>Home</Link></li>
            <li><Link to="/tours" onClick={toggleMenu}>Tours</Link></li>
            <li><Link to="/about" onClick={toggleMenu}>About</Link></li>
            <li><Link to="/contact" onClick={toggleMenu}>Contact</Link></li>
            <li><Link to="/support" onClick={toggleMenu}>Support</Link></li>
            <li><Link to="/Special_Support" onClick={toggleMenu}>Special_Support</Link></li>
            <li><Link to="/interview-prep" onClick={toggleMenu} style={{ color: '#ff4d4f', fontWeight: 'bold' }}>🔥 Interview Prep</Link></li>
          </ul>
        </div>
      )}
    </nav>
  );
}

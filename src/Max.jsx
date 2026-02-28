import React, { useState } from 'react';
import './Max.css';

export default function Max() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div>
      <header className='head'>
      <img src="31.png" alt="" />

        <nav className={menuOpen ? "nav active" : "nav"}>
          <a href="/">HOME</a>
          <a href="/about">ABOUT</a>
          
          <a href="/pages">SERVICES</a>
          
        
          <a href="/blog">BLOG</a>
          <a href="contact">CONTACT</a>
        </nav>

        {/* Hamburger ikonka */}
        <div
          className={menuOpen ? "burger active" : "burger"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </header>

      <div className="ul"></div>
    </div>
  );
}
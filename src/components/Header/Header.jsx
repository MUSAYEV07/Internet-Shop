import React, { useState } from "react";
import "./Header.css";

function Header() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "app dark" : "app"}>
      <header className="header">
        <div className="container header-container">
          <h1 className="logo">ShOP.CO</h1>

          <ul className={`menu ${open ? "open" : ""}`}>
            <li><a href="#">Shop</a></li>
            <li><a href="#">On Sale</a></li>
            <li><a href="#">New Arrivals</a></li>
            <li><a href="#">Brand</a></li>
          </ul>

          <div className="actions">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input type="text" placeholder="Search for products..." />
            </div>

            {/* Cart with badge */}
            <button className="cart-btn">
              🛒 <span className="badge">2</span>
            </button>

            {/* Dark mode */}
            <button className="dark-btn" onClick={() => setDark(!dark)}>
              🌙
            </button>

            {/* Hamburger */}
            <div
              className={`hamburger ${open ? "active" : ""}`}
              onClick={() => setOpen(!open)}
            >
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}

export default Header;
import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import "./Header.css";

function Header() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [cartCount, setCartCount] = useState(2);
  const [search, setSearch] = useState("");

  // 🌙 Dark mode localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDark(true);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  // 🔍 Search submit
  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Search:", search);
  };

  return (
    <div className={dark ? "app dark" : "app"}>
      <header className="header">
        <div className="container header-container">
          <h1 className="logo">SHOP.CO</h1>

          {/* MENU */}
          <ul className={`menu ${open ? "open" : ""}`}>
            {[
              { to: "/shop", label: "Shop" },
              { to: "/sale", label: "On Sale" },
              { to: "/arrvals", label: "New Arrivals" },
              { to: "/brend", label: "Brand" },
            ].map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) => (isActive ? "active" : "")}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* ACTIONS */}
          <div className="actions">
            {/* SEARCH */}
            <form className="search-box" onSubmit={handleSearch}>
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search for products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </form>

            {/* CART */}
            <button
              className="cart-btn"
              onClick={() => setCartCount(cartCount + 1)}
            >
              🛒 {cartCount > 0 && <span className="badge">{cartCount}</span>}
            </button>

            {/* DARK MODE */}
            <button className="dark-btn" onClick={() => setDark(!dark)}>
              {dark ? "☀️" : "🌙"}
            </button>

            {/* HAMBURGER */}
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
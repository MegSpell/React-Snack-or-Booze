// src/NavBar.js
import React from "react";
import { NavLink } from "react-router-dom";
import "./NavBar.css";

/**
 * NavBar Component
 * ------------------------------------------------------------
 * Provides site-wide navigation across all pages.
 * 
 * Uses React Router's <NavLink> for client-side routing:
 *  - Automatically applies the "active" class when the URL
 *    matches the link's destination.
 *  - This "active" class is styled in NavBar.css to highlight
 *    the current page (green accent pill).
 *
 * Bootstrap's flex and spacing classes handle alignment.
 */
function NavBar() {
  return (
    // <nav> acts as the main container for all nav links.
    // "navbar-expand" allows expansion on larger screens,
    // and "px-3" adds horizontal padding.
    <nav className="navbar navbar-expand navbar-dark bg-dark px-3">
      
      {/* ====== Brand / Home link ======
          - Clicking this returns to the homepage (/).
          - "exact" ensures this only highlights on the root path.
          - Styled with .navbar-brand in NavBar.css. */}
      <NavLink exact to="/" className="navbar-brand">
        Snack or Booze
      </NavLink>

      {/* ====== Nav Links Container ======
          - "navbar-nav ms-auto" keeps the links aligned right
            (ms-auto = Bootstrap margin-start: auto).
          - Each NavLink gets .nav-link styles from NavBar.css. */}
      <div className="navbar-nav ms-auto">
        <NavLink to="/snacks" className="nav-link">
          Snacks
        </NavLink>
        <NavLink to="/drinks" className="nav-link">
          Drinks
        </NavLink>
        <NavLink to="/add" className="nav-link">
          Add Item
        </NavLink>
      </div>
    </nav>
  );
}

export default NavBar;

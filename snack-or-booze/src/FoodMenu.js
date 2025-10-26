// src/FoodMenu.js
import React from "react";
import { Link } from "react-router-dom";
import "./FoodMenu.css";

/**
 * Menu Component
 * ------------------------------------------------------------
 * A generic reusable list view used for both Snacks and Drinks.
 * 
 * Props:
 *  - title: string → section title ("Snacks" or "Drinks")
 *  - items: array → list of item objects [{id, name, ...}, ...]
 *  - basePath: string → URL base for item details ("/snacks" or "/drinks")
 * 
 * Behavior:
 *  - Displays a heading and a card-style list of clickable item names.
 *  - Each item name links to its detail page using React Router's <Link>.
 *  - If new items are added through AddItemForm, they appear here automatically
 *    because the parent (App.js) updates the state and passes new props down.
 */
function Menu({ title, items = [], basePath }) {
  return (
    <section className="Menu col-md-8 mx-auto mt-4">
      {/* Section heading (ex: "Snacks" or "Drinks") */}
      <h3 className="mb-3">{title}</h3>

      {/* List of items: each <li> becomes a card-styled row from FoodMenu.css */}
      <ul className="list-group">
        {items.map(it => (
          <li className="list-group-item" key={it.id}>
            {/* React Router <Link> creates client-side navigation
                (no full page reload) to the detail page. 
                Example → /snacks/chips or /drinks/gin-and-tonic */}
            <Link to={`${basePath}/${it.id}`}>{it.name}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Menu;

// src/FoodItem.js
import React from "react";
import { useParams, Redirect } from "react-router-dom";

/**
 * Item Component
 * ------------------------------------------------------------
 * A generic detail page used for both Snacks and Drinks.
 *
 * Props:
 *  - items: array of all snack or drink objects [{id, name, description, recipe, serve}, ...]
 *  - cantFind: path to redirect to if an invalid ID is entered (e.g. "/snacks" or "/drinks")
 *
 * Behavior:
 *  - Reads the "id" param from the URL using useParams()
 *  - Finds the corresponding item object from the items array
 *  - If found, displays all of its details
 *  - If not found, redirects back to the appropriate list page
 */
function Item({ items = [], cantFind }) {

  /** Extract the `id` segment from the URL.
   *  Example: /snacks/chips → id === "chips"
   */
  const { id } = useParams();

  /** Look up the matching item by id.
   *  We convert both to strings in case one is a number
   *  (avoids equality mismatches like 1 vs "1").
   */
  const item = items.find(i => String(i.id) === String(id));

  /** If no matching item exists, redirect user to the list page
   *  instead of showing a blank or broken detail screen.
   */
  if (!item) return <Redirect to={cantFind} />;

  /** Render the item's details if found.
   *  Only display each section if the data is present
   *  (prevents showing empty <p> tags).
   */
  return (
    <section className="Item col-md-8 mx-auto mt-4">
      {/* Main title (e.g. "Gin and Tonic") */}
      <h3 className="mb-3">{item.name}</h3>

      {/* Optional short description */}
      {item.description && <p>{item.description}</p>}

      {/* Optional Recipe section */}
      {item.recipe && (
        <>
          <h6 className="mt-3">Recipe</h6>
          <p>{item.recipe}</p>
        </>
      )}

      {/* Optional Serve section */}
      {item.serve && (
        <>
          <h6 className="mt-3">Serve</h6>
          <p>{item.serve}</p>
        </>
      )}
    </section>
  );
}

export default Item;

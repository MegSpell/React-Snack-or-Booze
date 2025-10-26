// src/AddItemForm.js
import React, { useState } from "react";
import { useHistory } from "react-router-dom";

/**
 * AddItemForm
 * ------------
 * Reusable form for creating a new Snack or Drink.
 * 
 * Props:
 * - addSnack(data): function from App.js that posts a new snack to the API
 * - addDrink(data): function from App.js that posts a new drink to the API
 *
 * After a successful submission, it redirects to either /snacks or /drinks.
 * 
 * Note:
 * We automatically create a lowercase, hyphenated ID from the item's name
 * so it matches the format used in the starter database (e.g. "Gin and Tonic" → "gin-and-tonic").
 */
function AddItemForm({ addSnack, addDrink }) {

  /** useHistory gives us programmatic navigation (redirect after submit) */
  const history = useHistory();

  /** form type toggle ("snack" or "drink") */
  const [type, setType] = useState("snack");

  /** controlled form state for all input fields */
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    recipe: "",
    serve: "",
  });

  /**
   * slugify(name)
   * -------------
   * Turns a string like "Gin and Tonic!" into "gin-and-tonic"
   * Removes punctuation, lowercases everything, replaces spaces with dashes.
   */
  function slugify(str) {
    return String(str)
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "") // remove non-alphanumeric characters
      .replace(/\s+/g, "-")         // replace spaces with dashes
      .replace(/-+/g, "-");         // remove duplicate dashes
  }

  /**
   * handleChange()
   * ---------------
   * Updates formData state whenever the user types in an input.
   * Uses computed property names so each field updates itself.
   */
  function handleChange(evt) {
    const { name, value } = evt.target;
    setFormData(f => ({ ...f, [name]: value }));
  }

  /**
   * handleSubmit()
   * ---------------
   * Creates a payload object with a generated `id`, calls
   * the correct add function depending on the selected type,
   * then redirects the user to that section’s list page.
   */
  async function handleSubmit(evt) {
    evt.preventDefault();

    // make a shallow copy of formData and add a slugified id
    const payload = { id: slugify(formData.name), ...formData };

    try {
      if (type === "snack") {
        await addSnack(payload);      // call API helper from App.js
        history.push("/snacks");      // redirect to snacks list
      } else {
        await addDrink(payload);      // call API helper from App.js
        history.push("/drinks");      // redirect to drinks list
      }
    } catch (err) {
      // fallback error handling; could be replaced with a toast component later
      alert("Sorry, something went wrong adding the item.");
      console.error(err);
    }
  }

  /* ---------------------------- JSX RENDER ---------------------------- */
  return (
    <section className="AddItemForm col-md-8 mx-auto mt-4">
      <h3 className="mb-3">Add a Snack or Drink</h3>

      {/* onSubmit runs handleSubmit when user clicks Add */}
      <form onSubmit={handleSubmit}>

        {/* Dropdown to choose between snack or drink */}
        <div className="form-group mb-3">
          <label htmlFor="type">Type</label>
          <select
            className="form-control"
            id="type"  
            name="type"
            value={type}
            onChange={e => setType(e.target.value)}
          >
            <option value="snack">Snack</option>
            <option value="drink">Drink</option>
          </select>
        </div>

        {/* Required name field — used to generate id */}
        <div className="form-group mb-3">
          <label htmlFor="name">Name *</label>
          <input
            id="name"
            name="name"
            className="form-control"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder={type === "snack" ? "Nachos" : "Gin and Tonic"}
          />
        </div>

        {/* Optional description */}
        <div className="form-group mb-3">
          <label htmlFor="description">Description</label>
          <input
            id="description"
            name="description"
            className="form-control"
            value={formData.description}
            onChange={handleChange}
            placeholder="Short description"
          />
        </div>

        {/* Recipe field (how it's made) */}
        <div className="form-group mb-3">
          <label htmlFor="recipe">Recipe</label>
          <input
            id="recipe"
            name="recipe"
            className="form-control"
            value={formData.recipe}
            onChange={handleChange}
            placeholder="How it's made"
          />
        </div>

        {/* Serve field (how it's served) */}
        <div className="form-group mb-4">
          <label htmlFor="serve">Serve</label>
          <input
            id="serve"
            name="serve"
            className="form-control"
            value={formData.serve}
            onChange={handleChange}
            placeholder="How to serve"
          />
        </div>

        {/* Submit button dynamically updates label based on type */}
        <button className="btn btn-success">
          Add {type === "snack" ? "Snack" : "Drink"}
        </button>
      </form>
    </section>
  );
}

export default AddItemForm;

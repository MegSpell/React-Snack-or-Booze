// src/App.js
import React, { useEffect, useState } from "react";
import { Switch, Route } from "react-router-dom";
import NavBar from "./NavBar";
import Home from "./Home";
import Menu from "./FoodMenu";
import Item from "./FoodItem";
import AddItemForm from "./AddItemForm";
import SnackOrBoozeApi from "./Api";
import "./App.css";

/**
 * App
 * ---
 * Top-level component that:
 *  - fetches initial data (snacks & drinks) from the API
 *  - holds that data in state
 *  - defines all routes for the application
 *  - provides handlers to add a new snack or drink
 */
function App() {
  /** Lists of items for each resource (shared down as props) */
  const [snacks, setSnacks] = useState([]);
  const [drinks, setDrinks] = useState([]);

  /** Simple loading flag so we don't render routes before data arrives */
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Fetch both snacks and drinks on first mount.
   * Promise.all lets both requests happen in parallel for speed.
   */
  useEffect(() => {
    async function fetchAll() {
      try {
        const [snackData, drinkData] = await Promise.all([
          SnackOrBoozeApi.getSnacks(),
          SnackOrBoozeApi.getDrinks(),
        ]);
        setSnacks(snackData);
        setDrinks(drinkData);
      } finally {
        // even if a request fails, clear loading so we can show an error UI later if desired
        setIsLoading(false);
      }
    }
    fetchAll();
  }, []); // empty deps ⇒ run once on mount

  /**
   * addSnack
   * --------
   * POST a new snack via API, then append it to local state
   * so the UI updates immediately without a refetch.
   */
  async function addSnack(data) {
    const created = await SnackOrBoozeApi.addSnack(data);
    setSnacks(s => [...s, created]);
  }

  /**
   * addDrink
   * --------
   * POST a new drink via API, then append it to local state.
   */
  async function addDrink(data) {
    const created = await SnackOrBoozeApi.addDrink(data);
    setDrinks(d => [...d, created]);
  }

  /** While loading, keep UI minimal to avoid flicker */
  if (isLoading) return <p className="text-center mt-5">Loading…</p>;

  /**
   * Router
   * ------
   * Uses React Router v5:
   *  - /                → Home (shows counts)
   *  - /snacks          → Menu list for snacks
   *  - /snacks/:id      → Item detail for a single snack
   *  - /drinks          → Menu list for drinks
   *  - /drinks/:id      → Item detail for a single drink
   *  - /add             → Form to add snack or drink
   *  - (fallback)       → Friendly 404
   *
   * Menu and Item are generic, so we can reuse them for both resources.
   */
  return (
    <div className="App">
      <NavBar />

      <main className="container mt-3">
        <Switch>
          {/* Home page shows simple counts pulled from state */}
          <Route exact path="/">
            <Home snackCount={snacks.length} drinkCount={drinks.length} />
          </Route>

          {/* Snacks listing and detail routes */}
          <Route exact path="/snacks">
            <Menu title="Snacks" items={snacks} basePath="/snacks" />
          </Route>
          <Route exact path="/snacks/:id">
            <Item items={snacks} cantFind="/snacks" />
          </Route>

          {/* Drinks listing and detail routes (same generic components) */}
          <Route exact path="/drinks">
            <Menu title="Drinks" items={drinks} basePath="/drinks" />
          </Route>
          <Route exact path="/drinks/:id">
            <Item items={drinks} cantFind="/drinks" />
          </Route>

          {/* Add new item; handlers update state + backend */}
          <Route exact path="/add">
            <AddItemForm addSnack={addSnack} addDrink={addDrink} />
          </Route>

          {/* Catch-all 404 for unknown routes */}
          <Route>
            <p className="text-center mt-5">
              Hmmm. I can’t seem to find what you want.
            </p>
          </Route>
        </Switch>
      </main>
    </div>
  );
}

export default App;

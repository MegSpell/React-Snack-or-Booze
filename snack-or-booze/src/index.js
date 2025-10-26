// src/index.js
import React from "react";
import { createRoot } from "react-dom/client";   // modern React 18 API for rendering
import { BrowserRouter } from "react-router-dom"; // enables routing across the app
import "./index.css";                             // global theme & resets
import "bootstrap/dist/css/bootstrap.min.css";    // brings in Bootstrap styles
import App from "./App";                          // main top-level component
import * as serviceWorker from "./serviceWorker"; // optional offline support

/**
 * Entry point for the React application.
 * ------------------------------------------------------------
 * This file connects React to the actual HTML <div id="root">
 * element in public/index.html, wraps <App /> in the router,
 * and starts rendering the entire component tree.
 */

// 1️⃣ Grab the <div id="root"> from public/index.html.
const container = document.getElementById("root");

// 2️⃣ Create a root for React 18 rendering.
//    This replaces the old ReactDOM.render() API.
const root = createRoot(container);

// 3️⃣ Render the application.
//    BrowserRouter makes <Route> and <Link> work everywhere.
root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

// 4️⃣ Service worker configuration.
//    By default we unregister it (no offline caching).
//    You can change this to `register()` for PWA behavior.
serviceWorker.unregister();

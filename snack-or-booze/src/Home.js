// src/Home.js
import React from "react";
import { Card, CardBody, CardTitle } from "reactstrap"; // Bootstrap card components
import "./Home.css";

/**
 * Home Component
 * ------------------------------------------------------------
 * Displays the app's landing page with:
 *  - background image (see Home.css)
 *  - welcome text
 *  - dynamic counts for snacks and drinks
 *
 * Props:
 *  - snackCount: number → total snacks in the database
 *  - drinkCount: number → total drinks in the database
 *
 * These counts come from App.js, which fetches the data and
 * passes the array lengths down as props.
 */
function Home({ snackCount, drinkCount }) {
  return (
    // The outer div provides the full background image via CSS.
    <div className="Home-background">
      {/* The semi-transparent mint-green overlay card centered on screen */}
      <section className="Home-card col-md-8 mx-auto mt-4">
        {/* Using reactstrap's Card component to give a consistent Bootstrap look */}
        <Card>
          {/* Center text horizontally using Bootstrap utility class */}
          <CardBody className="text-center">
            {/* Welcome heading */}
            <CardTitle>
              <h3 className="font-weight-bold mb-3">
                Welcome to Snack or Booze!
              </h3>
            </CardTitle>

            {/* Short tagline under the title */}
            <p className="lead mb-3">Hand-crafted bites and sips.</p>

            {/* Badge displaying live snack & drink counts
                (styled with .Home-badge in Home.css) */}
            <div className="Home-badge">
              <span>🥨 {snackCount} Snacks</span>
              <span>•</span>
              <span>🍹 {drinkCount} Drinks</span>
            </div>
          </CardBody>
        </Card>
      </section>
    </div>
  );
}

export default Home;



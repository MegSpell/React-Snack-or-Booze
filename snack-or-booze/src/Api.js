// src/Api.js
import axios from "axios";

/**
 * Base URL for the backend API.
 * ----------------------------------------------------
 * In this project, json-server runs locally on port 5000,
 * so all snack & drink endpoints are available there.
 * 
 * Example endpoints:
 *  - GET  http://localhost:5000/snacks
 *  - POST http://localhost:5000/snacks
 *  - GET  http://localhost:5000/drinks
 *  - POST http://localhost:5000/drinks
 */
const BASE_API_URL = "http://localhost:5000";

/**
 * SnackOrBoozeApi
 * ----------------------------------------------------
 * A simple static class that wraps all API requests.
 * Each method uses axios to send a request to json-server.
 * 
 * Keeping these requests in a separate class keeps our
 * components clean and makes testing easier.
 */
class SnackOrBoozeApi {

  /**
   * getSnacks()
   * ------------
   * Sends a GET request to /snacks.
   * Returns an array of all snack objects from db.json.
   */
  static async getSnacks() {
    const res = await axios.get(`${BASE_API_URL}/snacks`);
    return res.data; // → [{id, name, description, recipe, serve}, ...]
  }

  /**
   * getDrinks()
   * ------------
   * Sends a GET request to /drinks.
   * Returns an array of all drink objects.
   */
  static async getDrinks() {
    const res = await axios.get(`${BASE_API_URL}/drinks`);
    return res.data;
  }

  /**
   * addSnack(data)
   * ---------------
   * Sends a POST request to /snacks with a new snack object.
   * Expects `data` to include at least:
   *  { id, name, description, recipe, serve }
   * Returns the newly created snack.
   */
  static async addSnack(data) {
    const res = await axios.post(`${BASE_API_URL}/snacks`, data);
    return res.data;
  }

  /**
   * addDrink(data)
   * ---------------
   * Same as addSnack, but for /drinks.
   * Adds a new drink to the backend and returns it.
   */
  static async addDrink(data) {
    const res = await axios.post(`${BASE_API_URL}/drinks`, data);
    return res.data;
  }
}

export default SnackOrBoozeApi;

import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "../App";
import SnackOrBoozeApi from "../Api";

// ---- mock the entire API module ----
jest.mock("../Api");

beforeEach(() => {
  SnackOrBoozeApi.getSnacks.mockResolvedValue([
    { id: "chips", name: "Chips" },
    { id: "cookies", name: "Cookies" },
  ]);
  SnackOrBoozeApi.getDrinks.mockResolvedValue([
    { id: "martini", name: "Martini" },
    { id: "beer", name: "Beer" },
  ]);
});

test("renders without crashing and shows nav + home content", async () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  // Step 1: confirm initial loading state is shown
  expect(screen.getByText(/Loading/i)).toBeInTheDocument();

  // Step 2: wait until the Navbar brand link appears (after fetch)
  await waitFor(() =>
    expect(screen.getByRole("link", { name: /Snack or Booze/i })).toBeInTheDocument()
  );

  // Step 3: now confirm other nav links
  expect(screen.getByRole("link", { name: /Snacks/i })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /Drinks/i })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /Add Item/i })).toBeInTheDocument();

  // Step 4: confirm the Home content loaded
  expect(await screen.findByText(/Welcome to Snack or Booze/i)).toBeInTheDocument();
});

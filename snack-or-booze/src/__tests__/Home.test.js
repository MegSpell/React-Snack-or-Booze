import { render, screen } from '@testing-library/react';
import Home from '../Home';

test('shows snack and drink counts', () => {
  render(<Home snackCount={3} drinkCount={2} />);
  expect(screen.getByText(/3 Snacks/i)).toBeInTheDocument();
  expect(screen.getByText(/2 Drinks/i)).toBeInTheDocument();
  expect(screen.getByText(/Welcome to Snack or Booze!/i)).toBeInTheDocument();
});

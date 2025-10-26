import { render, screen, fireEvent } from '@testing-library/react';
import { Router } from 'react-router-dom';
import { createMemoryHistory } from 'history';
import AddItemForm from '../AddItemForm';

function setup() {
  const addSnack = jest.fn().mockResolvedValue({});
  const addDrink = jest.fn().mockResolvedValue({});
  const history = createMemoryHistory({ initialEntries: ['/add'] });
  render(
    <Router history={history}>
      <AddItemForm addSnack={addSnack} addDrink={addDrink} />
    </Router>
  );
  return { addSnack, addDrink, history };
}

test('submits snack with slugified id and redirects to /snacks', async () => {
  const { addSnack, history } = setup();
  fireEvent.change(screen.getByLabelText(/Type/i), { target: { value: 'snack' }});
  fireEvent.change(screen.getByLabelText(/Name \*/i), { target: { value: 'Gin and Tonic' }});
  fireEvent.click(screen.getByRole('button', { name: /Add Snack/i }));

  // wait for promises in the component to resolve
  await screen.findByRole('button', { name: /Add Snack/i });

  expect(addSnack).toHaveBeenCalledWith(expect.objectContaining({
    id: 'gin-and-tonic',
    name: 'Gin and Tonic',
  }));
  expect(history.location.pathname).toBe('/snacks');
});

test('submits drink and redirects to /drinks', async () => {
  const { addDrink, history } = setup();
  fireEvent.change(screen.getByLabelText(/Type/i), { target: { value: 'drink' }});
  fireEvent.change(screen.getByLabelText(/Name \*/i), { target: { value: 'Mojito' }});
  fireEvent.click(screen.getByRole('button', { name: /Add Drink/i }));

  await screen.findByRole('button', { name: /Add Drink/i });

  expect(addDrink).toHaveBeenCalledWith(expect.objectContaining({
    id: 'mojito',
    name: 'Mojito',
  }));
  expect(history.location.pathname).toBe('/drinks');
});

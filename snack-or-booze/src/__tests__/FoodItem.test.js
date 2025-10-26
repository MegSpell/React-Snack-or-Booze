import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route } from 'react-router-dom';
import Item from '../FoodItem';

// Helper to render with a starting URL
function renderWithRoute(ui, { route = '/' } = {}) {
  window.history.pushState({}, 'Test page', route);
  return render(ui);
}

test('shows detail when item id exists', () => {
  const items = [{ id: 'chips', name: 'Chips', description: 'Salty!' }];
  renderWithRoute(
    <MemoryRouter initialEntries={['/snacks/chips']}>
      <Route path="/snacks/:id">
        <Item items={items} cantFind="/snacks" />
      </Route>
    </MemoryRouter>
  );
  expect(screen.getByText('Chips')).toBeInTheDocument();
  expect(screen.getByText('Salty!')).toBeInTheDocument();
});

test('redirects to list when id not found', () => {
  const items = [{ id: 'chips', name: 'Chips' }];
  render(
    <MemoryRouter initialEntries={['/snacks/NOT-THERE']}>
      <Route path="/snacks/:id">
        <Item items={items} cantFind="/snacks" />
      </Route>
      <Route path="/snacks">
        <div>Snacks List</div>
      </Route>
    </MemoryRouter>
  );
  // After redirect, list route should render
  expect(screen.getByText('Snacks List')).toBeInTheDocument();
});

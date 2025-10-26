import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Menu from '../FoodMenu';

test('renders items as links', () => {
  const items = [
    { id: 'chips', name: 'Chips' },
    { id: 'salsa', name: 'Salsa' },
  ];
  render(
    <MemoryRouter>
      <Menu title="Snacks" items={items} basePath="/snacks" />
    </MemoryRouter>
  );
  // Title
  expect(screen.getByText('Snacks')).toBeInTheDocument();
  // Links
  const chipsLink = screen.getByRole('link', { name: 'Chips' });
  const salsaLink = screen.getByRole('link', { name: 'Salsa' });
  expect(chipsLink).toHaveAttribute('href', '/snacks/chips');
  expect(salsaLink).toHaveAttribute('href', '/snacks/salsa');
});

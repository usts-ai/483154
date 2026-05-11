import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche la page NovaRoute', () => {
  render(<App />);
  expect(screen.getAllByText(/NovaRoute/i).length).toBeGreaterThan(0);
});

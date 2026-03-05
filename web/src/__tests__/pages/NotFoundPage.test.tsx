import React from 'react';
import { render, screen } from '@testing-library/react';
import NotFoundPage from '../../pages/NotFoundPage';
import '@testing-library/jest-dom'

test('renders Not found page with correct content', () => {
  render(<NotFoundPage />);
  expect(screen.getByText(/Not Found/i)).toBeInTheDocument();
});

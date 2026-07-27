import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the mosaic heading', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /seattle map mosaic/i })).toBeInTheDocument();
});

test('renders the mosaic controls', () => {
  render(<App />);
  expect(screen.getByLabelText(/tile size/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/road brightness threshold/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/contrast enhancement/i)).toBeInTheDocument();
});

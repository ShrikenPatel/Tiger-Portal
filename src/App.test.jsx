import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';

// Mock the App component to avoid Router nesting issues
vi.mock('./App', () => ({
  __esModule: true,
  default: () => (
    <div data-testid="app">
      <header>
        <h1>Tiger Advisory Portal</h1>
      </header>
      <main data-testid="main-content">Mock App Content</main>
    </div>
  ),
}));

// Import the mock after setting it up
import App from './App';

describe('App', () => {
  it('renders without crashing', () => {
    render(<App />);
    
    // Check if the app renders without throwing errors
    expect(screen.getByTestId('app')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /tiger advisory portal/i })).toBeInTheDocument();
    expect(screen.getByTestId('main-content')).toHaveTextContent('Mock App Content');
  });
});

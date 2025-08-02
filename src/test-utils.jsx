import { render } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { ToastProvider } from './contexts/ToastContext';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      // Turn off retries for tests
      retryOnMount: false,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
    },
  },
});

// Mock the useAuth hook to provide a default user
jest.mock('./hooks/useAuth', () => ({
  useAuth: () => ({
    user: { id: 'test-user-id', email: 'test@example.com' },
    isAuthenticated: true,
    login: jest.fn(),
    logout: jest.fn(),
  }),
}));

// Mock the supabase client
jest.mock('./lib/supabase', () => ({
  supabase: {
    from: jest.fn().mockReturnThis(),
    select: jest.fn().mockReturnThis(),
    insert: jest.fn().mockReturnThis(),
    update: jest.fn().mockReturnThis(),
    delete: jest.fn().mockReturnThis(),
    eq: jest.fn().mockReturnThis(),
    single: jest.fn().mockReturnThis(),
    data: [],
    error: null,
  },
}));

export const renderWithProviders = (
  ui,
  {
    route = '/',
    queryOptions = {},
    ...renderOptions
  } = {}
) => {
  window.history.pushState({}, 'Test page', route);
  
  const testQueryClient = new QueryClient({
    ...queryClient,
    defaultOptions: {
      ...queryClient.defaultOptions,
      ...queryOptions,
    },
  });
  
  const Wrapper = ({ children }) => (
    <ThemeProvider>
      <QueryClientProvider client={testQueryClient}>
        <ToastProvider>
          <BrowserRouter>
            {children}
          </BrowserRouter>
        </ToastProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );

  return {
    ...render(ui, { wrapper: Wrapper, ...renderOptions }),
    history: window.history,
    queryClient: testQueryClient,
  };
};

// Re-export everything
export * from '@testing-library/react';
// Override render method
export { renderWithProviders as render };

// Helper function to wait for loading to complete
export const waitForLoadingToFinish = () =>
  waitFor(
    () => {
      const loaders = [
        ...screen.queryAllByTestId(/loading/i),
        ...screen.queryAllByText(/loading/i),
      ];

      loaders.forEach((loader) =>
        expect(loader).not.toBeInTheDocument()
      );
    },
    { timeout: 4000 }
  );

// Re-export userEvent for convenience
export { default as userEvent } from '@testing-library/user-event';

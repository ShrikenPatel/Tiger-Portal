import { render, screen, waitFor, act } from '@testing-library/react';
import { vi } from 'vitest';
import { NetworkErrorBoundary } from '../NetworkErrorBoundary';

// Mock the useToast hook
vi.mock('../../hooks/use-toast.jsx', () => ({
  useToast: () => ({
    toast: vi.fn(),
  }),
  useToast: () => ({ toast: vi.fn() })
}));

describe('NetworkErrorBoundary', () => {
  const originalNavigator = global.navigator;
  
  beforeAll(() => {
    // Mock navigator.onLine
    Object.defineProperty(window, 'navigator', {
      value: { onLine: true },
      writable: true,
    });
  });
  
  afterEach(() => {
    // Reset the mock after each test
    window.navigator.onLine = true;
    vi.clearAllMocks();
  });
  
  afterAll(() => {
    // Restore the original navigator
    global.navigator = originalNavigator;
  });
  
  it('renders children when online', () => {
    render(
      <NetworkErrorBoundary>
        <div data-testid="child">Child Component</div>
      </NetworkErrorBoundary>
    );
    
    expect(screen.getByTestId('child')).toBeInTheDocument();
    expect(screen.queryByText('No Internet Connection')).not.toBeInTheDocument();
  });
  
  it('shows offline UI when navigator is offline', async () => {
    // Force offline mode
    window.navigator.onLine = false;
    
    render(
      <NetworkErrorBoundary>
        <div data-testid="child">Child Component</div>
      </NetworkErrorBoundary>
    );
    
    // Check that the offline UI is shown
    expect(screen.getByText('No Internet Connection')).toBeInTheDocument();
    expect(screen.getByText('Please check your network connection and try again.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /retry connection/i })).toBeInTheDocument();
    
    // Check that children are not rendered
    expect(screen.queryByTestId('child')).not.toBeInTheDocument();
  });
  
  it('shows online UI when connection is restored', async () => {
    // Start offline
    window.navigator.onLine = false;
    
    const { rerender } = render(
      <NetworkErrorBoundary>
        <div data-testid="child">Child Component</div>
      </NetworkErrorBoundary>
    );
    
    // Should show offline UI
    expect(screen.getByText('No Internet Connection')).toBeInTheDocument();
    
    // Go back online and wrap state updates in act
    await act(async () => {
      window.navigator.onLine = true;
      window.dispatchEvent(new Event('online'));
      // Allow time for state updates to process
      await new Promise(resolve => setTimeout(resolve, 0));
    });
    
    // Should now show children
    await waitFor(() => {
      expect(screen.queryByText('No Internet Connection')).not.toBeInTheDocument();
      expect(screen.getByTestId('child')).toBeInTheDocument();
    });
  });
  
  it('calls window.location.reload when retry button is clicked', () => {
    // Mock window.location.reload
    const originalLocation = window.location;
    delete window.location;
    window.location = { reload: vi.fn() };
    
    // Set offline
    window.navigator.onLine = false;
    
    render(
      <NetworkErrorBoundary>
        <div>Child Component</div>
      </NetworkErrorBoundary>
    );
    
    // Click the retry button
    const retryButton = screen.getByRole('button', { name: /retry connection/i });
    retryButton.click();
    
    // Check that reload was called
    expect(window.location.reload).toHaveBeenCalledTimes(1);
    
    // Restore window.location
    window.location = originalLocation;
  });
  
  it('cleans up event listeners on unmount', () => {
    const addEventListenerSpy = vi.spyOn(window, 'addEventListener');
    const removeEventListenerSpy = vi.spyOn(window, 'removeEventListener');
    
    const { unmount } = render(
      <NetworkErrorBoundary>
        <div>Child Component</div>
      </NetworkErrorBoundary>
    );
    
    // Should have set up event listeners
    expect(addEventListenerSpy).toHaveBeenCalledWith('online', expect.any(Function));
    expect(addEventListenerSpy).toHaveBeenCalledWith('offline', expect.any(Function));
    
    // Unmount the component
    unmount();
    
    // Should have removed event listeners
    expect(removeEventListenerSpy).toHaveBeenCalledWith('online', expect.any(Function));
    expect(removeEventListenerSpy).toHaveBeenCalledWith('offline', expect.any(Function));
    
    // Clean up
    addEventListenerSpy.mockRestore();
    removeEventListenerSpy.mockRestore();
  });
});

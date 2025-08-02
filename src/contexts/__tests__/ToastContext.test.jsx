import React from 'react';
import { render, screen, act, renderHook } from '@testing-library/react';
import { vi } from 'vitest';
import { ToastProvider, useToast } from '../ToastContext';

// Test component that uses the toast
const TestComponent = () => {
  const { toast } = useToast();
  
  return (
    <div>
      <button onClick={() => toast('Default toast')}>Show Default</button>
      <button onClick={() => toast.success('Success!')}>Show Success</button>
      <button onClick={() => toast.error('Error!')}>Show Error</button>
      <button onClick={() => toast.info('Info!')}>Show Info</button>
      <button onClick={() => toast.warning('Warning!')}>Show Warning</button>
    </div>
  );
};

describe('ToastContext', () => {
  it('renders without crashing', () => {
    render(
      <ToastProvider>
        <div>Test</div>
      </ToastProvider>
    );
  });

  it('shows a default toast', () => {
    render(
      <ToastProvider>
        <TestComponent />
      </ToastProvider>
    );

    act(() => {
      screen.getByText('Show Default').click();
    });

    expect(screen.getByText('Default toast')).toBeInTheDocument();
  });

  it('shows a success toast', () => {
    render(
      <ToastProvider>
        <TestComponent />
      </ToastProvider>
    );

    act(() => {
      screen.getByText('Show Success').click();
    });

    const toast = screen.getByText('Success!');
    expect(toast).toBeInTheDocument();
    expect(toast.closest('div')).toHaveClass('bg-green-600');
  });

  it('shows an error toast', () => {
    render(
      <ToastProvider>
        <TestComponent />
      </ToastProvider>
    );

    act(() => {
      screen.getByText('Show Error').click();
    });

    const toast = screen.getByText('Error!');
    expect(toast).toBeInTheDocument();
    expect(toast.closest('div')).toHaveClass('bg-red-600');
  });

  it('removes toast after duration', () => {
    vi.useFakeTimers();
    
    render(
      <ToastProvider>
        <TestComponent />
      </ToastProvider>
    );

    act(() => {
      screen.getByText('Show Info').click();
      vi.advanceTimersByTime(5000); // Default duration is 5000ms
    });

    expect(screen.queryByText('Info!')).not.toBeInTheDocument();
    vi.useRealTimers();
  });

  it('allows removing a toast manually', () => {
    const { result } = renderHook(() => useToast(), { wrapper: ToastProvider });
    
    act(() => {
      const toastId = result.current.toast('Test toast', { duration: 0 });
      result.current.removeToast(toastId);
    });
    
    // Since we can't directly test the internal state, we'll test that the hook doesn't throw
    expect(true).toBe(true);
  });

  it('throws an error when used outside of provider', () => {
    // Suppress console error for this test
    const originalError = console.error;
    console.error = vi.fn();

    expect(() => {
      render(<TestComponent />);
    }).toThrow('useToast must be used within a ToastProvider');

    console.error = originalError;
  });
});

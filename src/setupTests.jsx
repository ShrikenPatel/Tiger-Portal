import React from 'react';
import { vi, beforeAll, afterEach, afterAll } from 'vitest';
import { server } from './mocks/node';

// Start MSW server before all tests
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));

// Reset any request handlers that may be added during tests
// so they don't affect other tests
afterEach(() => server.resetHandlers());

// Clean up after all tests are done
afterAll(() => server.close());

// Mock window.matchMedia
global.matchMedia = global.matchMedia || function() {
  return {
    matches: false,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  };
};

// Mock ResizeObserver
class ResizeObserver {
  constructor(callback) {
    this.callback = callback;
    this.observe = vi.fn();
    this.unobserve = vi.fn();
    this.disconnect = vi.fn();
  }
}
global.ResizeObserver = ResizeObserver;

// Mock window.scrollTo
window.scrollTo = vi.fn();

// Mock window.getComputedStyle
window.getComputedStyle = () => ({
  getPropertyValue: () => '',
});

// Mock Next.js router
vi.mock('next/router', () => ({
  useRouter() {
    return {
      route: '/',
      pathname: '',
      query: {},
      asPath: '',
      push: vi.fn(),
      replace: vi.fn(),
      events: {
        on: vi.fn(),
        off: vi.fn(),
        emit: vi.fn(),
      },
      beforePopState: vi.fn(() => null),
      prefetch: vi.fn(() => Promise.resolve()),
    };
  },
}));

// Mock ReactDOM.createRoot
const originalCreateRoot = jest.requireActual('react-dom/client').createRoot;
vi.mock('react-dom/client', () => ({
  ...jest.requireActual('react-dom/client'),
  createRoot: (container, options) => {
    const root = originalCreateRoot(container, options);
    return {
      ...root,
      render: (element) => {
        // Use React 18's createRoot API but suppress the warning
        const originalConsoleError = console.error;
        console.error = (...args) => {
          if (args[0] && args[0].includes('ReactDOM.render is no longer supported')) {
            return;
          }
          originalConsoleError(...args);
        };
        
        try {
          return root.render(element);
        } finally {
          console.error = originalConsoleError;
        }
      },
    };
  },
}));

// Mock Lucide React icons
jest.mock('lucide-react', () => ({
  Loader2: jest.fn(({ className }) => <span data-testid="loader" className={className}>Loader</span>),
  // Add other icons as needed
}));

// Mock CSS modules
const mockCssModule = new Proxy(
  {},
  {
    get: (_, key) => key,
  }
);

global.CSS = { supports: () => false };

// Mock document.createRange
if (typeof document !== 'undefined') {
  document.createRange = () => ({
    setStart: () => {},
    setEnd: () => {},
    commonAncestorContainer: {
      nodeName: 'BODY',
      ownerDocument: document,
    },
  });
}

// Mock implementation of react-hot-toast
export const toast = {
  success: jest.fn(),
  error: jest.fn(),
  loading: jest.fn(),
  dismiss: jest.fn(),
  promise: jest.fn(),
  // Add any other toast methods you use
};

export default toast;

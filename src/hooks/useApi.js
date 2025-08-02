import { useState, useCallback } from 'react';
import axios from 'axios';
import { useApiError } from './useApiError';

// Create an axios instance with default config
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Important for sending cookies with cross-origin requests
});

// Request interceptor to add auth token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const useApi = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const { handleError } = useApiError();

  // Generic request method
  const request = useCallback(
    async ({ url, method = 'GET', data: requestData, params, headers = {} }) => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await api({
          url,
          method,
          data: requestData,
          params,
          headers: {
            ...headers,
          },
        });

        setData(response.data);
        return response.data;
      } catch (error) {
        const errorData = await handleError(error);
        setError(errorData);
        throw errorData;
      } finally {
        setIsLoading(false);
      }
    },
    [handleError]
  );

  // Convenience methods for common HTTP methods
  const get = useCallback(
    (url, params = {}, headers = {}) =>
      request({ url, method: 'GET', params, headers }),
    [request]
  );

  const post = useCallback(
    (url, data = {}, headers = {}) =>
      request({ url, method: 'POST', data, headers }),
    [request]
  );

  const put = useCallback(
    (url, data = {}, headers = {}) =>
      request({ url, method: 'PUT', data, headers }),
    [request]
  );

  const patch = useCallback(
    (url, data = {}, headers = {}) =>
      request({ url, method: 'PATCH', data, headers }),
    [request]
  );

  const del = useCallback(
    (url, data = {}, headers = {}) =>
      request({ url, method: 'DELETE', data, headers }),
    [request]
  );

  return {
    // State
    isLoading,
    error,
    data,
    
    // Methods
    request,
    get,
    post,
    put,
    patch,
    delete: del,
    
    // Reset state
    reset: () => {
      setError(null);
      setData(null);
    },
  };
};

// Export the axios instance for direct use when needed
export { api };

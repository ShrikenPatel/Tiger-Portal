import {
  DEFAULT_HEADERS,
  getAuthHeaders,
  handleResponse,
} from './config';
import { handleApiError } from './errorHandler';

class ApiClient {
  constructor(baseURL = '') {
    this.baseURL = baseURL;
    this.defaultOptions = {
      headers: { ...DEFAULT_HEADERS },
      credentials: 'include',
    };
  }

  /**
   * Set default headers for all requests
   * @param {Object} headers - Headers to set
   */
  setHeaders(headers) {
    this.defaultOptions.headers = {
      ...this.defaultOptions.headers,
      ...headers,
    };
  }

  /**
   * Set the authentication token
   * @param {string} token - The auth token
   */
  setAuthToken(token) {
    if (token) {
      this.setHeaders({
        Authorization: `Bearer ${token}`,
      });
    } else {
      // Remove the Authorization header if no token is provided
      const { Authorization, ...headers } = this.defaultOptions.headers;
      this.defaultOptions.headers = headers;
    }
  }

  /**
   * Create a full URL with query parameters
   * @param {string} url - The base URL
   * @param {Object} params - Query parameters
   * @returns {string} The full URL with query string
   */
  createUrlWithParams(url, params = {}) {
    if (!params || Object.keys(params).length === 0) {
      return url;
    }

    const queryString = new URLSearchParams(
      Object.entries(params)
        .filter(([_, value]) => value !== undefined && value !== null)
        .map(([key, value]) => [key, String(value)])
    ).toString();

    return queryString ? `${url}?${queryString}` : url;
  }

  /**
   * Make a request to the API
   * @private
   */
  async request(method, endpoint, data = {}, options = {}) {
    const url = endpoint.startsWith('http') ? endpoint : `${this.baseURL}${endpoint}`;
    const isFormData = data instanceof FormData;
    
    const headers = {
      ...(!isFormData && { 'Content-Type': 'application/json' }),
      ...this.defaultOptions.headers,
      ...options.headers,
    };

    // Remove content-type for FormData to let the browser set it with the correct boundary
    if (isFormData) {
      delete headers['Content-Type'];
    }

    const config = {
      ...this.defaultOptions,
      method,
      headers,
      ...options,
      ...(method !== 'GET' && method !== 'HEAD' && {
        body: isFormData ? data : JSON.stringify(data),
      }),
    };

    if (method === 'GET' && data) {
      const urlWithParams = this.createUrlWithParams(url, data);
      return this.fetchWithErrorHandling(urlWithParams, config);
    }

    return this.fetchWithErrorHandling(url, config);
  }

  /**
   * Fetch with error handling
   * @private
   */
  async fetchWithErrorHandling(url, config) {
    try {
      const response = await fetch(url, config);
      const data = await handleResponse(response);
      return { data, status: response.status };
    } catch (error) {
      const errorInfo = handleApiError(error, `API Request: ${config.method} ${url}`);
      throw errorInfo;
    }
  }

  // HTTP Methods
  get(endpoint, params = {}, options = {}) {
    return this.request('GET', endpoint, params, options);
  }

  post(endpoint, data = {}, options = {}) {
    return this.request('POST', endpoint, data, options);
  }

  put(endpoint, data = {}, options = {}) {
    return this.request('PUT', endpoint, data, options);
  }

  patch(endpoint, data = {}, options = {}) {
    return this.request('PATCH', endpoint, data, options);
  }

  delete(endpoint, data = {}, options = {}) {
    return this.request('DELETE', endpoint, data, options);
  }

  upload(endpoint, formData, options = {}) {
    return this.request('POST', endpoint, formData, {
      ...options,
      headers: {
        ...options.headers,
      },
    });
  }
}

// Create a singleton instance
export const apiClient = new ApiClient(import.meta.env.VITE_API_BASE_URL || '');

export default apiClient;

/**
 * API Configuration
 * Centralized configuration for all API endpoints
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

// Auth endpoints
export const AUTH_ENDPOINTS = {
  LOGIN: `${API_BASE_URL}/auth/login`,
  REGISTER: `${API_BASE_URL}/auth/register`,
  LOGOUT: `${API_BASE_URL}/auth/logout`,
  REFRESH_TOKEN: `${API_BASE_URL}/auth/refresh-token`,
  ME: `${API_BASE_URL}/auth/me`,
};

// Notes endpoints
export const NOTES_ENDPOINTS = {
  BASE: `${API_BASE_URL}/notes`,
  BY_ID: (id) => `${API_BASE_URL}/notes/${id}`,
  SHARE: (id) => `${API_BASE_URL}/notes/${id}/share`,
};

// Todos endpoints
export const TODOS_ENDPOINTS = {
  BASE: `${API_BASE_URL}/todos`,
  BY_ID: (id) => `${API_BASE_URL}/todos/${id}`,
  COMPLETE: (id) => `${API_BASE_URL}/todos/${id}/complete`,
};

// Deals endpoints
export const DEALS_ENDPOINTS = {
  BASE: `${API_BASE_URL}/deals`,
  BY_ID: (id) => `${API_BASE_URL}/deals/${id}`,
  UPDATES: (id) => `${API_BASE_URL}/deals/${id}/updates`,
};

// Quick Links endpoints
export const QUICK_LINKS_ENDPOINTS = {
  BASE: `${API_BASE_URL}/quick-links`,
  BY_ID: (id) => `${API_BASE_URL}/quick-links/${id}`,
  CATEGORIES: `${API_BASE_URL}/quick-links/categories`,
};

// Calendar endpoints
export const CALENDAR_ENDPOINTS = {
  EVENTS: `${API_BASE_URL}/calendar/events`,
  EVENT_BY_ID: (id) => `${API_BASE_URL}/calendar/events/${id}`,
  AVAILABILITY: `${API_BASE_URL}/calendar/availability`,
};

// User endpoints
export const USER_ENDPOINTS = {
  PROFILE: `${API_BASE_URL}/user/profile`,
  PREFERENCES: `${API_BASE_URL}/user/preferences`,
  AVATAR: `${API_BASE_URL}/user/avatar`,
};

// Default headers for API requests
export const DEFAULT_HEADERS = {
  'Content-Type': 'application/json',
  Accept: 'application/json',
};

/**
 * Gets the authorization header with the current token
 * @param {string} token - The auth token
 * @returns {Object} Headers with authorization
 */
export const getAuthHeaders = (token) => ({
  ...DEFAULT_HEADERS,
  Authorization: `Bearer ${token}`,
});

/**
 * Handles API response
 * @param {Response} response - The fetch response
 * @returns {Promise<any>} The response data
 */
export const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({
      message: response.statusText,
    }));
    throw new Error(error.message || 'Something went wrong');
  }
  
  // Handle 204 No Content
  if (response.status === 204) {
    return null;
  }
  
  return response.json();
};

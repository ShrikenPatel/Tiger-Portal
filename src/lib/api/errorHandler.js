/**
 * Handles API errors consistently across the application
 * @param {Error} error - The error object
 * @param {string} context - Context where the error occurred (e.g., 'fetchNotes', 'updateTodo')
 * @returns {Object} Object containing error details
 */
export function handleApiError(error, context = '') {
  console.error(`[${context}] Error:`, error);
  
  // Default error message
  let message = 'An unexpected error occurred';
  let status = 500;
  let code = 'UNKNOWN_ERROR';

  if (error.response) {
    // The request was made and the server responded with a status code
    // that falls out of the range of 2xx
    status = error.response.status;
    message = error.response.data?.message || error.response.statusText;
    code = error.response.data?.code || `HTTP_${status}`;
  } else if (error.request) {
    // The request was made but no response was received
    message = 'No response from server. Please check your connection.';
    code = 'NO_RESPONSE';
  } else if (error.message) {
    // Something happened in setting up the request that triggered an Error
    message = error.message;
    code = error.code || 'REQUEST_ERROR';
  }

  // Log the error in development
  if (import.meta.env.DEV) {
    console.group(`API Error: ${context}`);
    console.error('Message:', message);
    console.error('Status:', status);
    console.error('Code:', code);
    console.error('Original error:', error);
    console.groupEnd();
  }

  return {
    message,
    status,
    code,
    originalError: error,
    isNetworkError: !error.response && error.request,
    isServerError: error.response && error.response.status >= 500,
    isClientError: error.response && error.response.status >= 400 && error.response.status < 500,
  };
}

/**
 * Creates a consistent error response object
 * @param {string} message - Error message
 * @param {number} status - HTTP status code
 * @param {string} code - Error code
 * @param {any} details - Additional error details
 * @returns {Object} Formatted error object
 */
export function createErrorResponse(message, status = 500, code = 'UNKNOWN_ERROR', details = null) {
  return {
    success: false,
    error: {
      message,
      status,
      code,
      ...(details && { details }),
      timestamp: new Date().toISOString(),
    },
  };
}

/**
 * Creates a consistent success response object
 * @param {any} data - Response data
 * @param {string} message - Success message
 * @param {number} status - HTTP status code
 * @returns {Object} Formatted success response
 */
export function createSuccessResponse(data = null, message = 'Success', status = 200) {
  return {
    success: true,
    data,
    message,
    status,
    timestamp: new Date().toISOString(),
  };
}

/**
 * Wraps an async function with error handling
 * @param {Function} asyncFn - The async function to wrap
 * @param {string} context - Context for error messages
 * @returns {Function} Wrapped function with error handling
 */
export function withErrorHandling(asyncFn, context) {
  return async (...args) => {
    try {
      const result = await asyncFn(...args);
      return createSuccessResponse(result);
    } catch (error) {
      return handleApiError(error, context);
    }
  };
}

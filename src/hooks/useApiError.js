import { useCallback } from 'react';
import { useToast } from '../contexts/ToastContext';

export const useApiError = () => {
  const { toast } = useToast();

  const handleError = useCallback((error) => {
    let errorMessage = 'An unexpected error occurred. Please try again.';
    let errorTitle = 'Error';

    if (error.response) {
      // The request was made and the server responded with a status code
      // that falls out of the range of 2xx
      const { status, data } = error.response;
      
      switch (status) {
        case 400:
          errorTitle = 'Bad Request';
          errorMessage = data?.message || 'Invalid request parameters';
          break;
        case 401:
          errorTitle = 'Unauthorized';
          errorMessage = 'Your session has expired. Please log in again.';
          // Optionally redirect to login
          // navigate('/login', { replace: true });
          break;
        case 403:
          errorTitle = 'Forbidden';
          errorMessage = 'You do not have permission to perform this action.';
          break;
        case 404:
          errorTitle = 'Not Found';
          errorMessage = 'The requested resource was not found.';
          break;
        case 409:
          errorTitle = 'Conflict';
          errorMessage = data?.message || 'A conflict occurred with the current state of the resource.';
          break;
        case 429:
          errorTitle = 'Too Many Requests';
          errorMessage = 'Too many requests. Please try again later.';
          break;
        case 500:
          errorTitle = 'Server Error';
          errorMessage = 'An error occurred on the server. Please try again later.';
          break;
        default:
          errorTitle = `Error ${status}`;
          errorMessage = data?.message || 'An error occurred while processing your request.';
      }
    } else if (error.request) {
      // The request was made but no response was received
      errorTitle = 'Network Error';
      errorMessage = 'Unable to connect to the server. Please check your internet connection.';
    } else {
      // Something happened in setting up the request that triggered an Error
      errorMessage = error.message || errorMessage;
    }

    console.error(`[API Error] ${errorTitle}:`, error);
    
    // Show error toast
    toast({
      title: errorTitle,
      description: errorMessage,
      variant: 'destructive',
    });

    // Return a rejected promise with the error for further handling if needed
    return Promise.reject(error);
  }, [toast]);

  return { handleError };
};

// Example usage:
// const { handleError } = useApiError();
// try {
//   const response = await api.get('/some-endpoint');
//   return response.data;
// } catch (error) {
//   return handleError(error);
// }

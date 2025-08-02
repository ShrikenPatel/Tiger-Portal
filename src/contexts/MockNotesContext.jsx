import { createContext } from 'react';

// Create a mock context with default values
export const mockNotesContext = {
  notes: [],
  sharedNotes: [],
  loading: false,
  error: null,
  createNote: async () => {},
  updateNote: async () => {},
  deleteNote: async () => {},
  fetchNotes: async () => {},
  fetchSharedNotes: async () => {}
};

// Create and export the mock context
export const MockNotesContext = createContext(mockNotesContext);

// Mock provider component
export function MockNotesProvider({ children }) {
  return (
    <MockNotesContext.Provider value={mockNotesContext}>
      {children}
    </MockNotesContext.Provider>
  );
}

// Mock hook that returns the mock context
export function useMockNotes() {
  return mockNotesContext;
}

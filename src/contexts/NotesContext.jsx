import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getNotes, getSharedNotes } from '../services/notesService';
import { useAuth } from './AuthContext';

const NotesContext = createContext();

export function NotesProvider({ children }) {
  const { user, loading: authLoading } = useAuth();
  const [notes, setNotes] = useState([]);
  const [sharedNotes, setSharedNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [initialLoad, setInitialLoad] = useState(true);

  const fetchNotes = useCallback(async () => {
    if (!user?.id) {
      setNotes([]);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await getNotes(user.id);
      setNotes(data || []);
    } catch (error) {
      console.error('Error fetching notes:', error);
      setError(error);
      setNotes([]);
    } finally {
      setLoading(false);
      if (initialLoad) setInitialLoad(false);
    }
  }, [user?.id, user?.email, initialLoad]);

  const fetchSharedNotes = useCallback(async () => {
    try {
      setError(null);
      const data = await getSharedNotes();
      setSharedNotes(data || []);
    } catch (error) {
      console.error('Error fetching shared notes:', error);
      setError(error);
      setSharedNotes([]);
    }
  }, []);

  // Fetch notes when user is authenticated
  useEffect(() => {
    if (authLoading || initialLoad) return;
    
    fetchNotes();
    fetchSharedNotes();
  }, [user?.id, authLoading, fetchNotes, fetchSharedNotes, initialLoad]);

  // Handle initial load
  useEffect(() => {
    if (!authLoading) {
      setInitialLoad(false);
      fetchNotes();
      fetchSharedNotes();
    }
  }, [authLoading, fetchNotes, fetchSharedNotes]);



  const createNote = async (note) => {
    try {
      setError(null);
      const newNote = await notesService.createNote({
        ...note,
        user_email: user.email
      });
      setNotes((prev) => [...prev, newNote]);
      if (newNote.is_shared) {
        setSharedNotes((prev) => [...prev, newNote]);
      }
      return newNote;
    } catch (error) {
      console.error('Error creating note:', error);
      setError(error);
      throw error;
    }
  };

  const updateNote = async (id, updates) => {
    try {
      setError(null);
      const updatedNote = await notesService.updateNote(id, updates, user.id);
      setNotes(notes.map(note => 
        note.id === id ? updatedNote : note
      ));
      if (updates.is_shared) {
        setSharedNotes(sharedNotes.map(note => 
          note.id === id ? updatedNote : note
        ));
      }
      return updatedNote;
    } catch (error) {
      console.error('Error updating note:', error);
      setError(error);
      throw error;
    }
  };

  const deleteNote = async (id) => {
    try {
      setError(null);
      await notesService.deleteNote(id, user.id);
      setNotes(notes.filter(note => note.id !== id));
      setSharedNotes(sharedNotes.filter(note => note.id !== id));
    } catch (error) {
      console.error('Error deleting note:', error);
      setError(error);
      throw error;
    }
  };

  const value = {
    notes,
    sharedNotes,
    loading,
    error,
    createNote,
    updateNote,
    deleteNote,
    fetchNotes,
    fetchSharedNotes,
  };

  return (
    <NotesContext.Provider value={value}>
      {children}
    </NotesContext.Provider>
  );
}

export function useNotes() {
  const context = useContext(NotesContext);
  if (!context) {
    throw new Error('useNotes must be used within a NotesProvider');
  }
  return context;
}

import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

export function useNotes() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();

  // Fetch notes
  const fetchNotes = useCallback(async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from('notes')
        .select('*')
        .or(`user_id.eq.${user.id},is_shared.eq.true`)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setNotes(data || []);
    } catch (err) {
      setError(err);
      console.error('Error fetching notes:', err);
    } finally {
      setLoading(false);
    }
  }, [user]);
  
  // Get shared notes (visible to all users as Company Announcements)
  const getCompanyAnnouncements = useCallback(() => {
    return notes.filter(note => note.is_shared);
  }, [notes]);
  
  // Get personal notes (only visible to the creator)
  const getPersonalNotes = useCallback(() => {
    if (!user) return [];
    return notes.filter(note => note.user_id === user.id && !note.is_shared);
  }, [notes, user]);

  // Create a new note
  const createNote = async (noteData) => {
    try {
      const { data, error } = await supabase
        .from('notes')
        .insert([noteData])
        .select();

      if (error) throw error;
      setNotes(prev => [...prev, data[0]]);
      return data[0];
    } catch (err) {
      setError(err);
      throw err;
    }
  };

  // Update a note
  const updateNote = async (noteId, updates) => {
    try {
      const { data, error } = await supabase
        .from('notes')
        .update(updates)
        .eq('id', noteId)
        .select()
        .single();

      if (error) throw error;
      setNotes(prev => 
        prev.map(note => 
          note.id === noteId ? data : note
        )
      );
      return data;
    } catch (err) {
      setError(err);
      throw err;
    }
  };

  // Delete a note
  const deleteNote = async (noteId) => {
    try {
      const { error } = await supabase
        .from('notes')
        .delete()
        .eq('id', noteId);

      if (error) throw error;
      setNotes(prev => prev.filter(note => note.id !== noteId));
    } catch (err) {
      setError(err);
      throw err;
    }
  };

  // Initialize notes on mount and when user changes
  useEffect(() => {
    if (user) {
      fetchNotes();
    } else {
      setNotes([]);
    }
  }, [user, fetchNotes]);

  return {
    notes,
    loading,
    error,
    createNote,
    updateNote,
    deleteNote,
    fetchNotes,
    getCompanyAnnouncements,
    getPersonalNotes
  };
}

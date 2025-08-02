import { supabase } from '../lib/supabase';

export const notesService = {
  // Create a new note
  async createNote({ content, isShared = false }) {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError) throw userError;
      if (!user) throw new Error('User not authenticated');

      const noteData = {
        content,
        is_shared: isShared,
        user_id: user.id,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      const { data, error } = await supabase
        .from('notes')
        .insert(noteData)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error creating note:', error);
      throw error;
    }
  },

  // Get all notes for the current user
  async getNotes() {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError) throw userError;
      if (!user) return [];

      const { data, error } = await supabase
        .from('notes')
        .select('*')
        .eq('user_id', user.id)
        .order('updated_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching notes:', error);
      throw error;
    }
  },

  // Get shared notes
  async getSharedNotes() {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError) throw userError;
      if (!user) return [];

      const { data, error } = await supabase
        .from('notes')
        .select('*')
        .eq('is_shared', true)
        .neq('user_id', user.id) // Don't include user's own notes
        .order('updated_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching shared notes:', error);
      return [];
    }
  },

  // Get a single note by ID
  async getNoteById(id) {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError) throw userError;
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('notes')
        .select('*')
        .eq('id', id)
        .or(`user_id.eq.${user.id},is_shared.eq.true`)
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching note:', error);
      throw error;
    }
  },

  // Update a note
  async updateNote(id, { content, isShared }) {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError) throw userError;
      if (!user) throw new Error('User not authenticated');

      const updateData = {
        content,
        is_shared: isShared,
        updated_at: new Date().toISOString()
      };

      const { data, error } = await supabase
        .from('notes')
        .update(updateData)
        .eq('id', id)
        .eq('user_id', user.id) // Only allow updating own notes
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error updating note:', error);
      throw error;
    }
  },

  // Delete a note
  async deleteNote(id) {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError) throw userError;
      if (!user) throw new Error('User not authenticated');

      const { error } = await supabase
        .from('notes')
        .delete()
        .eq('id', id)
        .eq('user_id', user.id); // Only allow deleting own notes

      if (error) throw error;
      return true;
    } catch (error) {
      console.error('Error deleting note:', error);
      throw error;
    }
  }
};

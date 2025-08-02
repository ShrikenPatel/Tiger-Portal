import { supabase } from '../lib/supabaseClient';

export const getNotes = async (userId) => {
  const { data, error } = await supabase
    .from('notes')
    .select('id, title, content, user_id, created_at, updated_at, is_shared')
    .or(`user_id.eq.${userId},is_shared.eq.true`)
    .order('updated_at', { ascending: false });
  
  if (error) throw error;
  return data || [];
};

export const getNoteById = async (id) => {
  const { data, error } = await supabase
    .from('notes')
    .select('id, title, content, user_id, created_at, updated_at, is_shared')
    .eq('id', id)
    .single();
    
  if (error) throw error;
  return data;
};

export const createNote = async (note) => {
  const { data, error } = await supabase
    .from('notes')
    .insert([{
      content: note.content,
      user_id: note.user_id,
      is_shared: note.is_shared || false
    }])
    .select()
    .single();
    
  if (error) throw error;
  return data;
};

export const updateNote = async (id, updates) => {
  const { data, error } = await supabase
    .from('notes')
    .update({ 
      ...updates,
      updated_at: new Date().toISOString()
    })
    .eq('id', id)
    .select()
    .single();
    
  if (error) throw error;
  return data;
};

export const deleteNote = async (id) => {
  const { error } = await supabase
    .from('notes')
    .delete()
    .eq('id', id);
    
  if (error) throw error;
  return true;
};

export const getSharedNotes = async () => {
  const { data, error } = await supabase
    .from('notes')
    .select('id, content, created_at, updated_at')
    .eq('is_shared', true)
    .order('updated_at', { ascending: false });
  
  if (error) throw error;
  return data || [];
};

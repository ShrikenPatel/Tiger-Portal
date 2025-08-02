import { supabase } from '../lib/supabaseClient';

export const getTodos = async (userId) => {
  const { data, error } = await supabase
    .from('todos')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data || [];
};

export const getTodoById = async (id) => {
  const { data, error } = await supabase
    .from('todos')
    .select('id, content, completed, created_at, updated_at')
    .eq('id', id)
    .single();
    
  if (error) throw error;
  return data;
};

const stripHtml = (html) => {
  // Handle null or undefined input
  if (!html) return '';
  // Create a temporary div element
  const tmp = document.createElement('div');
  // Set the HTML content
  tmp.innerHTML = html;
  // Return the text content without any HTML tags
  return tmp.textContent || tmp.innerText || '';
};

export const createTodo = async (todo) => {
  // Clean the content by removing HTML tags
  const cleanContent = stripHtml(todo.content);
  
  const { data, error } = await supabase
    .from('todos')
    .insert([{
      content: cleanContent,
      user_id: todo.user_id,
      completed: todo.completed || false
    }])
    .select()
    .single();
    
  if (error) throw error;
  return data;
};

export const updateTodo = async (id, updates) => {
  // Clean the content if it exists in updates
  const cleanUpdates = { ...updates };
  if (cleanUpdates.content) {
    cleanUpdates.content = stripHtml(cleanUpdates.content);
  }
  
  const { data, error } = await supabase
    .from('todos')
    .update({ 
      ...cleanUpdates,
      updated_at: new Date().toISOString()
    })
    .eq('id', id)
    .select()
    .single();
    
  if (error) throw error;
  return data;
};

export const deleteTodo = async (id) => {
  const { error } = await supabase
    .from('todos')
    .delete()
    .eq('id', id);
    
  if (error) throw error;
  return true;
};

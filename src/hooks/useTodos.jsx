import { useState, useEffect, useContext } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

export function useTodos() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();

  // Fetch todos for the current user
  const fetchTodos = async () => {
    try {
      if (!user) return; // Don't fetch if no user is logged in
      
      setLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from('todos')
        .select('*')
        .eq('user_id', user.id) // Only fetch todos for the current user
        .order('created_at', { ascending: false });

      if (error) throw error;
      setTodos(data || []);
    } catch (err) {
      setError(err);
      console.error('Error fetching todos:', err);
    } finally {
      setLoading(false);
    }
  };

  // Add a new todo
  const addTodo = async (todoData) => {
    try {
      const { data, error } = await supabase
        .from('todos')
        .insert([todoData])
        .select();

      if (error) throw error;
      setTodos(prev => [...prev, data[0]]);
      return data[0];
    } catch (err) {
      setError(err);
      throw err;
    }
  };

  // Update a todo
  const updateTodo = async (todoId, updates) => {
    try {
      const { data, error } = await supabase
        .from('todos')
        .update(updates)
        .eq('id', todoId)
        .select()
        .single();

      if (error) throw error;
      setTodos(prev => 
        prev.map(todo => 
          todo.id === todoId ? data : todo
        )
      );
      return data;
    } catch (err) {
      setError(err);
      throw err;
    }
  };

  // Toggle todo completion
  const toggleTodo = async (todoId) => {
    try {
      const todo = todos.find(t => t.id === todoId);
      if (!todo) throw new Error('Todo not found');

      const { error } = await supabase
        .from('todos')
        .update({ completed: !todo.completed })
        .eq('id', todoId);

      if (error) throw error;
      setTodos(prev => 
        prev.map(todo => 
          todo.id === todoId ? { ...todo, completed: !todo.completed } : todo
        )
      );
    } catch (err) {
      setError(err);
      throw err;
    }
  };

  // Delete a todo
  const deleteTodo = async (todoId) => {
    try {
      const { error } = await supabase
        .from('todos')
        .delete()
        .eq('id', todoId);

      if (error) throw error;
      setTodos(prev => prev.filter(todo => todo.id !== todoId));
    } catch (err) {
      setError(err);
      throw err;
    }
  };

  // Initialize todos on mount and when user changes
  useEffect(() => {
    if (user) {
      fetchTodos();
    } else {
      // Clear todos when user logs out
      setTodos([]);
      setLoading(false);
    }
  }, [user]);

  return {
    todos,
    loading,
    error,
    addTodo,
    updateTodo,
    toggleTodo,
    deleteTodo,
    fetchTodos
  };
}

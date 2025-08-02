import { createContext, useContext, useState, useEffect } from 'react';
import { getTodos, createTodo, updateTodo as updateTodoService, deleteTodo as deleteTodoService } from '../services/todoService';
import { useAuth } from './AuthContext';

const TodoContext = createContext();

export function TodoProvider({ children }) {
  const { user } = useAuth();
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user?.id) {
      fetchTodos();
    } else {
      setLoading(false);
    }
  }, [user?.id]);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getTodos(user.id);
      setTodos(data || []);
    } catch (err) {
      console.error('Error fetching todos:', err);
      setError(err);
      setTodos([]);
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async (todoData) => {
    try {
      setError(null);
      // Ensure we're passing the todo data with the correct structure
      const newTodo = await createTodo({
        content: todoData.content,
        user_id: user.id,
        completed: todoData.completed || false,
        created_at: todoData.created_at || new Date().toISOString()
      });
      setTodos(prev => [newTodo, ...prev]);
      return newTodo;
    } catch (err) {
      console.error('Error adding todo:', err);
      setError(err);
      throw err;
    }
  };

  const toggleTodo = async (id) => {
    try {
      setError(null);
      const todo = todos.find(t => t.id === id);
      if (!todo) throw new Error('Todo not found');
      
      const updatedTodo = await updateTodo(id, {
        completed: !todo.completed
      });
      
      setTodos(prev => prev.map(t => 
        t.id === id ? updatedTodo : t
      ));
      
      return updatedTodo;
    } catch (err) {
      console.error('Error toggling todo:', err);
      setError(err);
      throw err;
    }
  };

  const deleteTodo = async (id) => {
    try {
      setError(null);
      await deleteTodoService(id);
      setTodos(prev => prev.filter(t => t.id !== id));
      return true;
    } catch (err) {
      console.error('Error deleting todo:', err);
      setError(err);
      throw err;
    }
  };

  const updateTodo = async (id, updates) => {
    try {
      setError(null);
      const updatedTodo = await updateTodoService(id, updates);
      
      setTodos(prev => 
        prev.map(t => t.id === id ? updatedTodo : t)
      );
      return updatedTodo;
    } catch (err) {
      console.error('Error updating todo:', err);
      setError(err);
      throw err;
    }
  };

  const value = {
    todos,
    loading,
    error,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodo,
    refreshTodos: fetchTodos
  };

  return (
    <TodoContext.Provider value={value}>
      {children}
    </TodoContext.Provider>
  );
}

export function useTodos() {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodos must be used within a TodoProvider');
  }
  return context;
}

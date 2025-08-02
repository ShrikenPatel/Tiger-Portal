import { supabase } from '../lib/supabase';

export const todoService = {
  // Create a new todo
  async createTodo(content) {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError) throw userError;
      if (!user) throw new Error('User not authenticated');

      const todoData = {
        content,
        user_id: user.id,
        completed: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      const { data, error } = await supabase
        .from('todo')
        .insert(todoData)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error creating todo:', error);
      throw error;
    }
  },

  // Get all todos for the current user
  async getTodos() {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError) throw userError;
      if (!user) return [];

      const { data, error } = await supabase
        .from('todo')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching todos:', error);
      throw error;
    }
  },

  // Get a single todo by ID
  async getTodoById(id) {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError) throw userError;
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('todo')
        .select('*')
        .eq('id', id)
        .eq('user_id', user.id)
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching todo:', error);
      throw error;
    }
  },

  // Update a todo
  async updateTodo(id, updates) {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError) throw userError;
      if (!user) throw new Error('User not authenticated');

      // Don't allow updating user_id or created_at
      const { user_id, created_at, ...safeUpdates } = updates;

      const updateData = {
        ...safeUpdates,
        updated_at: new Date().toISOString(),
      };

      const { data, error } = await supabase
        .from('todo')
        .update(updateData)
        .eq('id', id)
        .eq('user_id', user.id)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error updating todo:', error);
      throw error;
    }
  },

  // Delete a todo
  async deleteTodo(id) {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError) throw userError;
      if (!user) throw new Error('User not authenticated');

      const { error } = await supabase
        .from('todo')
        .delete()
        .eq('id', id)
        .eq('user_id', user.id);

      if (error) throw error;
      return true;
    } catch (error) {
      console.error('Error deleting todo:', error);
      throw error;
    }
  },

  // Toggle todo completion status
  async toggleTodoStatus(id, currentStatus) {
    try {
      const isCompleted = currentStatus === 'completed';
      return await this.updateTodo(id, {
        completed: !isCompleted,
        completed_at: isCompleted ? null : new Date().toISOString()
      });
    } catch (error) {
      console.error('Error toggling todo status:', error);
      throw error;
    }
  },

  // Get all completed todos
  async getCompletedTodos() {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError) throw userError;
      if (!user) return [];

      const { data, error } = await supabase
        .from('todo')
        .select('*')
        .eq('user_id', user.id)
        .eq('completed', true)
        .order('completed_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error getting completed todos:', error);
      throw error;
    }
  },

  // Get todos grouped by category
  async getTodosByCategory() {
    try {
      const todos = await this.getTodos();
      
      // Group todos by category
      const todosByCategory = todos.reduce((acc, todo) => {
        const category = todo.category || 'Uncategorized';
        if (!acc[category]) {
          acc[category] = [];
        }
        acc[category].push(todo);
        return acc;
      }, {});

      // Convert to array and sort categories
      return Object.entries(todosByCategory)
        .map(([category, todos]) => ({
          category,
          todos: todos.sort((a, b) => {
            // Sort by due date (nulls last) then by priority
            if (a.due_date && !b.due_date) return -1;
            if (!a.due_date && b.due_date) return 1;
            if (a.due_date && b.due_date) {
              return new Date(a.due_date) - new Date(b.due_date);
            }
            // If due dates are equal or both null, sort by priority
            const priorityOrder = { 'Urgent': 0, 'High': 1, 'Medium': 2, 'Low': 3 };
            return (priorityOrder[a.priority] || 4) - (priorityOrder[b.priority] || 4);
          })
        }))
        .sort((a, b) => a.category.localeCompare(b.category));
    } catch (error) {
      console.error('Error grouping todos by category:', error);
      throw error;
    }
  }
};

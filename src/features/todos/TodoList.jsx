import { useState, useRef, useEffect } from 'react';
import { useTodos } from '../../contexts/TodoContext';
import { PencilIcon, TrashIcon, CheckIcon } from '@heroicons/react/24/outline';

export default function TodoList() {
  const { todos, loading, error, toggleTodo, deleteTodo, updateTodo } = useTodos();
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');
  const editInputRef = useRef(null);

  const stripHtml = (html) => {
    // Create a temporary div element
    const tmp = document.createElement('div');
    // Set the HTML content
    tmp.innerHTML = html;
    // Return the text content without any HTML tags
    return tmp.textContent || tmp.innerText || '';
  };

  const handleEditStart = (todo) => {
    setEditingId(todo.id);
    // Strip any HTML tags from the content before editing
    setEditValue(stripHtml(todo.content));
  };

  const handleEditSave = async (id) => {
    if (!editValue.trim()) return;
    
    try {
      // Pass the content as an object with the content property
      await updateTodo(id, { content: editValue });
      setEditingId(null);
      setEditValue('');
    } catch (error) {
      console.error('Failed to update todo:', error);
      // Re-throw the error so it can be caught by any error boundaries
      throw error;
    }
  };

  const handleKeyDown = (e, id) => {
    if (e.key === 'Enter') {
      handleEditSave(id);
    } else if (e.key === 'Escape') {
      setEditingId(null);
      setEditValue('');
    }
  };

  useEffect(() => {
    if (editingId !== null && editInputRef.current) {
      editInputRef.current.focus();
      const length = editInputRef.current.value.length;
      editInputRef.current.setSelectionRange(length, length);
    }
  }, [editingId]);

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="animate-pulse flex items-center p-3 rounded-lg bg-background-light/30">
            <div className="h-5 w-5 rounded-full bg-gray-700 mr-3"></div>
            <div className="flex-1">
              <div className="h-4 bg-gray-700 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-gray-800 rounded w-1/2"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-500/10 border border-red-500 text-red-500 p-4 rounded-lg">
        <p className="font-semibold">Error loading todos</p>
        <p className="text-sm">{error.message || 'An unknown error occurred'}</p>
      </div>
    );
  }

  if (todos.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="mx-auto w-16 h-16 bg-background-light/30 rounded-full flex items-center justify-center mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-300 mb-1">No todos yet</h3>
        <p className="text-gray-400">Get started by adding a new todo</p>
      </div>
    );
  }

  if (todos.length === 0) {
    return (
      <div className="text-center py-8 px-4">
        <div className="mx-auto w-14 h-14 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-3">
          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
          </svg>
        </div>
        <h3 className="text-base font-medium text-gray-700 dark:text-gray-300 mb-1">No tasks yet</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">Add a task to get started</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {todos.map((todo) => {
        const isCompleted = todo.completed;
        return (
        <div
          key={todo.id}
          className={`group todo-item flex items-start p-4 rounded-xl transition-all duration-200 ${
            isCompleted 
              ? 'bg-white/50 dark:bg-gray-800/30 border border-gray-100 dark:border-gray-700/30 completed' 
              : 'bg-white dark:bg-gray-800 shadow-sm hover:shadow-md border border-gray-100 dark:border-gray-700/50 hover:border-primary-100 dark:hover:border-gray-600/80'
          }`}
        >
          <input
            type="checkbox"
            checked={isCompleted}
            onChange={() => toggleTodo(todo.id)}
            className="todo-checkbox"
            aria-label={isCompleted ? 'Mark as incomplete' : 'Mark as complete'}
          />

          {editingId === todo.id ? (
            <div className="flex-1">
              <input
                ref={editInputRef}
                type="text"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onKeyDown={(e) => handleKeyDown(e, todo.id)}
                onBlur={() => handleEditSave(todo.id)}
                className="w-full bg-transparent border-0 border-b border-gray-300 dark:border-gray-600 focus:border-primary-500 focus:ring-0 px-0 py-1 text-gray-900 dark:text-white"
                autoFocus
              />
            </div>
          ) : (
            <div className="flex-1 min-w-0">
              <p
                className={`text-sm font-medium leading-tight break-words todo-text ${
                  isCompleted 
                    ? 'line-through text-gray-400 dark:text-gray-500' 
                    : 'text-gray-900 dark:text-gray-100'
                }`}
                onDoubleClick={() => handleEditStart(todo)}
              >
                {todo.content}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 truncate">
                <span>Created: {new Date(todo.created_at).toLocaleDateString()}</span>
                {todo.completed_at && (
                  <span className="ml-2">
                    • Completed: {new Date(todo.completed_at).toLocaleDateString()}
                  </span>
                )}
              </p>
            </div>
          )}

          <div className="flex space-x-0.5 ml-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleEditStart(todo);
              }}
              className="text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 p-1.5 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/70 transition-colors"
              aria-label="Edit todo"
              title="Edit task"
            >
              <PencilIcon className="h-4 w-4" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (window.confirm('Are you sure you want to delete this task?')) {
                  deleteTodo(todo.id);
                }
              }}
              className="text-gray-400 hover:text-red-500 dark:hover:text-red-400 p-1.5 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/70 transition-colors"
              aria-label="Delete todo"
              title="Delete task"
            >
              <TrashIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      );})}
    </div>
  );
};

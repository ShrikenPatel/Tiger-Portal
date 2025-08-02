import { useState } from 'react';
import { useTodos } from '../../contexts/TodoContext';
import { useAuth } from '../../contexts/AuthContext';
import { PlusIcon } from '@heroicons/react/24/outline';

export default function TodoForm() {
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { addTodo } = useTodos();
  const { user } = useAuth();

  const stripHtml = (html) => {
    // Create a temporary div element
    const tmp = document.createElement('div');
    // Set the HTML content
    tmp.innerHTML = html;
    // Return the text content without any HTML tags
    return tmp.textContent || tmp.innerText || '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanContent = stripHtml(content).trim();
    if (!cleanContent || !user) return;

    try {
      setIsSubmitting(true);
      await addTodo({
        content: cleanContent,
        user_id: user.id,
        completed: false,
        created_at: new Date().toISOString()
      });
      setContent('');
    } catch (error) {
      console.error('Failed to add todo:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mb-6">
      <form onSubmit={handleSubmit}>
        <div className="flex items-stretch bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden border border-gray-200 dark:border-gray-700 focus-within:ring-2 focus-within:ring-primary-500 focus-within:border-transparent transition-all duration-200 hover:shadow-md">
          <input
            type="text"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What needs to be done?"
            className="flex-1 bg-transparent border-0 px-5 py-4 text-base text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-0"
            disabled={isSubmitting}
            aria-label="New todo content"
          />
          <button
            type="submit"
            disabled={!content.trim() || isSubmitting}
            className={`flex items-center justify-center px-5 ${
              !content.trim() || isSubmitting
                ? 'bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed'
                : 'bg-primary-500 hover:bg-primary-600 text-white hover:shadow-md'
            } transition-all duration-200 ease-in-out`}
            aria-label="Add todo"
          >
            {isSubmitting ? (
              <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <PlusIcon className="h-5 w-5 mr-2" />
                <span className="font-medium text-sm">Add</span>
              </>
            )}
          </button>
        </div>
        {!content.trim() && (
          <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 ml-1">
            Press Enter or click Add to save your task
          </p>
        )}
      </form>
    </div>
  );
}

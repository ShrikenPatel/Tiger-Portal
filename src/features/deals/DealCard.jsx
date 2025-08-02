import { useState } from 'react';
import { PencilIcon, TrashIcon, ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';

export default function DealCard({ deal, onEdit, onDelete, onUpdate }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [updateText, setUpdateText] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState('');

  const handleAddUpdate = async (e) => {
    e.preventDefault();
    if (!updateText.trim()) {
      setError('Update text cannot be empty');
      return;
    }
    
    try {
      setError('');
      setIsUpdating(true);
      await onUpdate(deal.id, updateText);
      setUpdateText('');
    } catch (error) {
      console.error('Failed to add update:', error);
      setError(error.message || 'Failed to add update. Please try again.');
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden border border-gray-200 dark:border-gray-700">
      <div className="p-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {deal.deal_name}
            </h3>
            {(deal.account || deal.contact) && (
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {deal.account && <span>{deal.account}</span>}
                {deal.account && deal.contact && <span> • </span>}
                {deal.contact && <span>{deal.contact}</span>}
              </p>
            )}
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => onEdit(deal)}
              className="text-gray-400 hover:text-blue-500 p-1"
              aria-label="Edit deal"
            >
              <PencilIcon className="h-5 w-5" />
            </button>
            <button
              onClick={() => onDelete(deal.id)}
              className="text-gray-400 hover:text-red-500 p-1"
              aria-label="Delete deal"
            >
              <TrashIcon className="h-5 w-5" />
            </button>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-gray-400 hover:text-gray-600 p-1"
              aria-label={isExpanded ? 'Collapse' : 'Expand'}
            >
              {isExpanded ? (
                <ChevronUpIcon className="h-5 w-5" />
              ) : (
                <ChevronDownIcon className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {isExpanded && (
          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="mb-4">
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Updates
              </h4>
              {deal.deal_update ? (
                <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded whitespace-pre-wrap text-sm text-gray-700 dark:text-gray-300">
                  {deal.deal_update}
                </div>
              ) : (
                <p className="text-sm text-gray-500 dark:text-gray-400 italic">
                  No updates yet
                </p>
              )}
            </div>

            <form onSubmit={handleAddUpdate} className="mt-2 space-y-2">
              {error && (
                <div className="text-sm text-red-600 dark:text-red-400">
                  {error}
                </div>
              )}
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={updateText}
                  onChange={(e) => {
                    setUpdateText(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Add an update..."
                  className={`flex-1 px-3 py-2 border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm ${
                    error 
                      ? 'border-red-500 dark:border-red-400' 
                      : 'border-gray-300 dark:border-gray-600'
                  }`}
                  disabled={isUpdating}
                  aria-label="Add deal update"
                />
                <button
                  type="submit"
                  disabled={!updateText.trim() || isUpdating}
                  className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isUpdating ? (
                    <span className="inline-flex items-center">
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Adding...
                    </span>
                  ) : 'Add'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
      <div className="bg-gray-50 dark:bg-gray-700 px-4 py-2 text-xs text-gray-500 dark:text-gray-400">
        Created: {new Date(deal.created_at).toLocaleString()}
        {deal.updated_at !== deal.created_at && (
          <span className="ml-2">
            • Updated: {new Date(deal.updated_at).toLocaleString()}
          </span>
        )}
      </div>
    </div>
  );
}

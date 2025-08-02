import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNotes } from '../../contexts/NotesContext';

function NoteCard({ note }) {
  const { user } = useAuth();
  const { updateNote, deleteNote } = useNotes();
  const [editing, setEditing] = useState(false);
  const [content, setContent] = useState(note.content);

  const handleEdit = async () => {
    if (content.trim()) {
      await updateNote(note.id, {
        content,
        is_shared: note.is_shared,
      });
      setEditing(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        await deleteNote(note.id);
      } catch (error) {
        console.error('Error deleting note:', error);
      }
    }
  };

  return (
    <div className="bg-background-lighter rounded-lg p-4 mb-4">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          {editing ? (
            <div className="mb-2">
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full bg-transparent border border-primary-500 rounded p-2 focus:outline-none text-white mb-2"
                rows={4}
                autoFocus
              />
              <div className="flex justify-end space-x-2">
                <button
                  onClick={() => setEditing(false)}
                  className="px-3 py-1 text-sm text-gray-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  onClick={handleEdit}
                  className="px-3 py-1 text-sm bg-primary-500 text-white rounded hover:bg-primary-600"
                  disabled={!content.trim()}
                >
                  Save
                </button>
              </div>
            </div>
          ) : (
            <p className="text-text-light mb-2 whitespace-pre-wrap">{note.content}</p>
          )}
        </div>
        {!editing && user?.id === note.user_id && (
          <div className="flex space-x-2 ml-2">
            <button
              onClick={() => setEditing(true)}
              className="text-gray-400 hover:text-primary-400"
              title="Edit note"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
              </svg>
            </button>
            <button
              onClick={handleDelete}
              className="text-gray-400 hover:text-red-400"
              title="Delete note"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        )}
      </div>

      <div className="flex justify-between items-center text-text-light text-sm mt-2 pt-2 border-t border-gray-700">
        <span className="text-xs text-gray-400">
          {new Date(note.created_at).toLocaleString(undefined, {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}
          {note.is_shared && (
            <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-900 text-blue-200">
              <svg className="mr-1 w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 3.636a1 1 0 010 1.414 7 7 0 009.9 9.9 1 1 0 011.414-1.414 9 9 0 00-12.728 0 1 1 0 01-1.414 0z" clipRule="evenodd" />
                <path fillRule="evenodd" d="M7.05 6.636a1 1 0 010 1.414 3 3 0 004.95 2.309 1 1 0 111.414 1.414 5 5 0 01-8.45-2.823 1 1 0 011.086-1.086z" clipRule="evenodd" />
              </svg>
              Shared
            </span>
          )}
        </span>
      </div>
    </div>
  );
}

export default NoteCard;

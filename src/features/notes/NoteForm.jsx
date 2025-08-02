import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../../components/ui/Button';
import { Textarea } from '../../components/ui/Textarea';
import { Label } from '../../components/ui/Label';
import { Switch } from '../../components/ui/Switch';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';

const NoteForm = ({ onSubmit, isShared = false, initialContent = '', onCancel, isSubmitting = false }) => {
  const [content, setContent] = useState(initialContent);
  const [isSharedState, setIsShared] = useState(isShared);
  const [title, setTitle] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    setContent(initialContent);
  }, [initialContent]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim() || !user) return;

    const noteData = {
      title: title.trim() || 'Untitled Note',
      content: content.trim(),
      is_shared: isSharedState,
      user_id: user.id,
    };

    try {
      await onSubmit(noteData);
      // Only reset if not in edit mode
      if (!initialContent) {
        setContent('');
        setTitle('');
      }
    } catch (error) {
      console.error('Error saving note:', error);
    }
  };

  return (
    <div className="bg-gray-900 rounded-lg p-6 shadow-sm">
      <div className="pb-2">
        <h3 className="text-xl text-white font-semibold">Create New Note</h3>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="title" className="text-white">Title</Label>
          <Input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note title"
            className="w-full bg-gray-800 text-white placeholder-gray-400 border-gray-700 focus:ring-1 focus:ring-blue-500"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="content" className="text-white">Content</Label>
          <Textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your note here..."
            className="min-h-[180px] w-full bg-gray-800 text-white placeholder-gray-400 border-gray-700 focus:ring-1 focus:ring-blue-500"
            required
          />
        </div>

        <div className="flex items-center space-x-3 pt-2">
          <Switch
            id="shared-note"
            checked={isSharedState}
            onCheckedChange={setIsShared}
            disabled={isSubmitting}
            className="data-[state=checked]:bg-blue-500 data-[state=unchecked]:bg-gray-600"
          />
          <Label 
            htmlFor="shared-note" 
            className="text-sm font-normal text-white cursor-pointer"
          >
            {isSharedState ? 'Shared (Visible to all team members)' : 'Private (Only visible to you)'}
          </Label>
        </div>

        <div className="flex justify-end space-x-3 pt-4 border-t border-gray-800">
          {onCancel && (
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={isSubmitting}
              className="min-w-[100px]"
            >
              Cancel
            </Button>
          )}
          <Button 
            type="submit" 
            disabled={isSubmitting || !content.trim()}
            className="min-w-[120px]"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Saving...
              </>
            ) : 'Save Note'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default NoteForm;

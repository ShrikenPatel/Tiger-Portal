import { useContext } from 'react';
import { NotesContext } from '../../contexts/NotesContext';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Plus } from 'lucide-react';

export function NotesList() {
  const { notes, fetchNotes, fetchSharedNotes } = useContext(NotesContext);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Notes</h2>
        <Button onClick={fetchNotes}>
          <Plus className="mr-2 h-4 w-4" />
          New Note
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {notes.map((note) => (
          <Card key={note.id}>
            <CardHeader>
              <CardTitle>{note.is_shared ? 'Company Announcement' : 'Personal Note'}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="line-clamp-3">{note.content}</p>
              <div className="mt-2 flex justify-between text-sm text-muted-foreground">
                <span>{new Date(note.created_at).toLocaleDateString()}</span>
                {note.updated_at && (
                  <span>Updated: {new Date(note.updated_at).toLocaleDateString()}</span>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

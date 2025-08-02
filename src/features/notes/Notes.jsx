import { useState } from 'react';
import { useNotes } from '../../hooks/useNotes';
import NoteForm from './NoteForm';
import NoteList from './NoteList';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/Tabs';

const Notes = () => {
  const [activeTab, setActiveTab] = useState('personal');
  const { 
    loading, 
    error, 
    getCompanyAnnouncements, 
    getPersonalNotes,
    createNote,
    updateNote,
    deleteNote
  } = useNotes();
  
  const personalNotes = getPersonalNotes();
  const companyAnnouncements = getCompanyAnnouncements();

  if (loading) return <div className="p-4">Loading notes...</div>;
  if (error) return <div className="p-4 text-red-500">Error: {error.message}</div>;

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white dark:drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">Notes</h1>
      </div>
      
      <Tabs 
        value={activeTab} 
        onValueChange={setActiveTab}
        className="space-y-4"
      >
        <TabsList>
          <TabsTrigger value="personal">My Notes</TabsTrigger>
          <TabsTrigger value="announcements">Company Announcements</TabsTrigger>
        </TabsList>
        
        <TabsContent value="personal" className="space-y-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4 text-black">Create New Note</h2>
            <NoteForm 
              onSubmit={createNote} 
              isShared={false} 
            />
          </div>
          
          <div className="mt-6">
            <h2 className="text-xl font-semibold mb-4">My Personal Notes</h2>
            {personalNotes.length > 0 ? (
              <NoteList 
                notes={personalNotes} 
                onUpdate={updateNote} 
                onDelete={deleteNote}
                showActions={true}
              />
            ) : (
              <p className="text-gray-500 dark:text-gray-400">You don't have any personal notes yet.</p>
            )}
          </div>
        </TabsContent>
        
        <TabsContent value="announcements" className="space-y-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4 text-black">Create Company Announcement</h2>
            <NoteForm 
              onSubmit={createNote} 
              isShared={true}
            />
          </div>
          
          <div className="mt-6">
            <h2 className="text-xl font-semibold mb-4">Company Announcements</h2>
            {companyAnnouncements.length > 0 ? (
              <NoteList 
                notes={companyAnnouncements}
                onUpdate={updateNote}
                onDelete={deleteNote}
                showActions={true}
              />
            ) : (
              <p className="text-gray-500 dark:text-gray-400">No company announcements yet.</p>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Notes;

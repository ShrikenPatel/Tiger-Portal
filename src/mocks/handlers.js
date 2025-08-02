import { http, HttpResponse } from 'msw';

// Mock data
const mockNotes = [
  {
    id: '1',
    title: 'Test Note',
    content: 'This is a test note',
    is_shared: false,
    user_id: 'test-user-id',
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Company Announcement',
    content: 'This is a company announcement',
    is_shared: true,
    user_id: 'admin-user-id',
    created_at: new Date().toISOString(),
  },
];

export const handlers = [
  // Mock GET /notes endpoint
  http.get('https://your-supabase-url/rest/v1/notes', ({ request }) => {
    const url = new URL(request.url);
    const user_id = url.searchParams.get('user_id');
    const is_shared = url.searchParams.get('is_shared');
    
    let filteredNotes = [...mockNotes];
    
    if (user_id) {
      filteredNotes = filteredNotes.filter(note => note.user_id === user_id);
    }
    
    if (is_shared) {
      filteredNotes = filteredNotes.filter(note => note.is_shared === (is_shared === 'true'));
    }
    
    return res(
      ctx.status(200),
      ctx.json(filteredNotes)
    );
  }),
  
  // Mock POST /notes endpoint
  rest.post('https://your-supabase-url/rest/v1/notes', async (req, res, ctx) => {
    const newNote = await req.json();
    const noteWithId = {
      ...newNote,
      id: Math.random().toString(36).substr(2, 9),
      created_at: new Date().toISOString(),
    };
    
    mockNotes.push(noteWithId);
    
    return res(
      ctx.status(201),
      ctx.json(noteWithId)
    );
  }),
  
  // Add more mock handlers as needed
];

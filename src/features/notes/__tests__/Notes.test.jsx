import { render, screen, waitFor, fireEvent, waitForLoadingToFinish } from '../../test-utils';
import { server } from '../../mocks/node';
import { rest } from 'msw';
import Notes from '../Notes';
import { useNotes } from '../../hooks/useNotes';

// Mock the useNotes hook
jest.mock('../../hooks/useNotes');

const mockPersonalNotes = [
  {
    id: '1',
    title: 'Personal Note 1',
    content: 'This is a personal note',
    is_shared: false,
    user_id: 'test-user-id',
    created_at: new Date().toISOString(),
  },
];

const mockCompanyAnnouncements = [
  {
    id: '2',
    title: 'Company Announcement',
    content: 'This is a company announcement',
    is_shared: true,
    user_id: 'admin-user-id',
    created_at: new Date().toISOString(),
  },
];

describe('Notes Feature', () => {
  beforeEach(() => {
    // Reset all mocks before each test
    jest.clearAllMocks();
    
    // Setup default mock implementation
    useNotes.mockImplementation(() => ({
      loading: false,
      error: null,
      getPersonalNotes: jest.fn().mockReturnValue(mockPersonalNotes),
      getCompanyAnnouncements: jest.fn().mockReturnValue(mockCompanyAnnouncements),
      createNote: jest.fn().mockResolvedValue({ id: 'new-note-id' }),
      updateNote: jest.fn().mockResolvedValue({}),
      deleteNote: jest.fn().mockResolvedValue({}),
    }));
  });

  it('should display personal notes tab by default', async () => {
    render(<Notes />);
    
    // Check if personal notes tab is active by default
    expect(screen.getByRole('tab', { name: /my notes/i })).toHaveAttribute('data-state', 'active');
    
    // Check if personal notes are displayed
    await waitFor(() => {
      expect(screen.getByText('Personal Note 1')).toBeInTheDocument();
      expect(screen.getByText('This is a personal note')).toBeInTheDocument();
    });
  });
  
  it('should switch to company announcements tab', async () => {
    render(<Notes />);
    
    // Click on company announcements tab
    fireEvent.click(screen.getByRole('tab', { name: /company announcements/i }));
    
    // Check if company announcements are displayed
    await waitFor(() => {
      expect(screen.getByText('Company Announcement')).toBeInTheDocument();
      expect(screen.getByText('This is a company announcement')).toBeInTheDocument();
    });
  });

  it('should allow creating a new personal note', async () => {
    const mockCreateNote = jest.fn().mockResolvedValue({ id: 'new-note-id' });
    useNotes.mockImplementation(() => ({
      loading: false,
      error: null,
      getPersonalNotes: jest.fn().mockReturnValue(mockPersonalNotes),
      getCompanyAnnouncements: jest.fn().mockReturnValue(mockCompanyAnnouncements),
      createNote: mockCreateNote,
      updateNote: jest.fn(),
      deleteNote: jest.fn(),
    }));
    
    render(<Notes />);
    
    // Fill out the form
    const titleInput = screen.getByLabelText(/title/i);
    const contentInput = screen.getByLabelText(/content/i);
    const saveButton = screen.getByRole('button', { name: /save/i });
    
    fireEvent.change(titleInput, { target: { value: 'New Personal Note' } });
    fireEvent.change(contentInput, { target: { value: 'This is a new personal note' } });
    
    // Submit the form
    fireEvent.click(saveButton);
    
    // Verify the createNote function was called with the correct data
    await waitFor(() => {
      expect(mockCreateNote).toHaveBeenCalledWith({
        title: 'New Personal Note',
        content: 'This is a new personal note',
        is_shared: false,
      });
    });
  });
  
  it('should allow creating a company announcement', async () => {
    const mockCreateNote = jest.fn().mockResolvedValue({ id: 'new-announcement-id' });
    useNotes.mockImplementation(() => ({
      loading: false,
      error: null,
      getPersonalNotes: jest.fn().mockReturnValue(mockPersonalNotes),
      getCompanyAnnouncements: jest.fn().mockReturnValue(mockCompanyAnnouncements),
      createNote: mockCreateNote,
      updateNote: jest.fn(),
      deleteNote: jest.fn(),
    }));
    
    render(<Notes />);
    
    // Switch to company announcements tab
    fireEvent.click(screen.getByRole('tab', { name: /company announcements/i }));
    
    // Fill out the form
    const titleInput = screen.getByLabelText(/title/i);
    const contentInput = screen.getByLabelText(/content/i);
    const sharedToggle = screen.getByRole('switch', { name: /shared/i });
    const saveButton = screen.getByRole('button', { name: /save/i });
    
    fireEvent.change(titleInput, { target: { value: 'New Company Announcement' } });
    fireEvent.change(contentInput, { target: { value: 'This is a new company announcement' } });
    
    // Toggle the shared switch (should already be on for announcements tab)
    fireEvent.click(sharedToggle);
    
    // Submit the form
    fireEvent.click(saveButton);
    
    // Verify the createNote function was called with the correct data
    await waitFor(() => {
      expect(mockCreateNote).toHaveBeenCalledWith({
        title: 'New Company Announcement',
        content: 'This is a new company announcement',
        is_shared: true,
      });
    });
  });
  
  it('should handle loading state', async () => {
    useNotes.mockImplementation(() => ({
      loading: true,
      error: null,
      getPersonalNotes: jest.fn().mockReturnValue([]),
      getCompanyAnnouncements: jest.fn().mockReturnValue([]),
      createNote: jest.fn(),
      updateNote: jest.fn(),
      deleteNote: jest.fn(),
    }));
    
    render(<Notes />);
    
    // Verify loading state is shown
    expect(screen.getByText(/loading notes/i)).toBeInTheDocument();
  });
  
  it('should handle errors', async () => {
    const errorMessage = 'Failed to load notes';
    useNotes.mockImplementation(() => ({
      loading: false,
      error: new Error(errorMessage),
      getPersonalNotes: jest.fn().mockReturnValue([]),
      getCompanyAnnouncements: jest.fn().mockReturnValue([]),
      createNote: jest.fn(),
      updateNote: jest.fn(),
      deleteNote: jest.fn(),
    }));
    
    render(<Notes />);
    
    // Verify error message is shown
    expect(screen.getByText(new RegExp(errorMessage, 'i'))).toBeInTheDocument();
  });
});

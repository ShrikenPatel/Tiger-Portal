import { useState, useCallback, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { format, formatDistanceToNow } from 'date-fns';
import { useToast } from '../contexts/ToastContext';
import { useNotes } from '../hooks/useNotes';
import { useAuth } from "../contexts/AuthContext";
import { Button } from '../components/ui/Button';
import { X, Calendar, FileText, FilePlus, Plus, CheckCircle, Clock, AlertCircle, ChevronRight, HandCoins, Pencil, PlusCircle, ChevronDown } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../components/ui/Card';
import { useTodos } from '../contexts/TodoContext';
import WorldClock from '../components/WorldClock';

// useDeals hook with state management
const useDeals = () => {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch deals on component mount
  useEffect(() => {
    const fetchDeals = async () => {
      try {
        setLoading(true);
        // In a real implementation, this would fetch from an API
        // const response = await fetch('/api/deals');
        // const data = await response.json();
        // setDeals(data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching deals:', err);
        setError('Failed to load deals');
        setLoading(false);
      }
    };

    fetchDeals();
  }, []);

  const addDeal = async (deal) => {
    try {
      setLoading(true);
      // In a real implementation, this would make an API call
      // const response = await fetch('/api/deals', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(deal)
      // });
      // const newDeal = await response.json();
      const newDeal = { ...deal, id: Date.now().toString() };
      setDeals(prevDeals => [...prevDeals, newDeal]);
      setLoading(false);
      return newDeal;
    } catch (err) {
      console.error('Error adding deal:', err);
      setError('Failed to add deal');
      setLoading(false);
      throw err;
    }
  };

  return {
    deals,
    loading,
    error,
    addDeal,
  };
};

// Mock useTodos hook with todo-related functions
const useSafeTodos = () => {
  const context = useTodos?.();
  const todos = context?.todos || [];
  const loading = context?.loading || false;
  
  // If the context is not available, provide mock implementations
  if (!context) {
    return {
      todos,
      loading,
      addTodo: async (todo) => {
        console.log('Adding todo (mock):', todo);
        return { ...todo, id: Date.now().toString() };
      },
      toggleTodo: async (id) => {
        console.log('Toggling todo (mock):', id);
        return { id, completed: true };
      },
      updateTodo: async (id, updates) => {
        console.log('Updating todo (mock):', id, updates);
        return { id, ...updates };
      },
      deleteTodo: async (id) => {
        console.log('Deleting todo (mock):', id);
        return true;
      }
    };
  }

  // If context is available, use its methods
  return {
    todos,
    loading,
    addTodo: context.addTodo,
    toggleTodo: context.toggleTodo,
    updateTodo: context.updateTodo,
    deleteTodo: context.deleteTodo,
  };
};

// Size classes for modals and other components
const sizeClasses = {
  sm: 'max-w-md',
  md: 'max-w-xl',
  lg: 'max-w-3xl',
  xl: 'max-w-5xl',
  full: 'max-w-full w-full m-4',
};

// US Federal Holidays for 2023-2024
const holidays = [
  { name: "New Year's Day", date: new Date('2024-01-01') },
  { name: "Martin Luther King Jr. Day", date: new Date('2024-01-15') },
  { name: "Presidents' Day", date: new Date('2024-02-19') },
  { name: "Memorial Day", date: new Date('2024-05-27') },
  { name: "Juneteenth", date: new Date('2024-06-19') },
  { name: "Independence Day", date: new Date('2024-07-04') },
  { name: "Labor Day", date: new Date('2024-09-02') },
  { name: "Indigenous Peoples' Day", date: new Date('2024-10-14') },
  { name: "Veterans Day", date: new Date('2024-11-11') },
  { name: "Thanksgiving Day", date: new Date('2024-11-28') },
  { name: "Christmas Day", date: new Date('2024-12-25') },
];

// Use the real notes context if available, otherwise use the mock one
const useSafeNotes = () => {
  try {
    // @ts-ignore - Dynamic import to avoid runtime errors
    const context = useNotes?.();
    return context || useMockNotes();
  } catch (error) {
    console.warn('Using mock notes context:', error);
    return useMockNotes();
  }
};

// Reusable Modal Component with animations and better UX
const Modal = ({ isOpen, onClose, title, children, size = 'md' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const modalRef = useRef(null);
  

  const handleClose = useCallback(() => {
    setIsVisible(false);
    // Allow the animation to complete before closing
    setTimeout(() => onClose(), 200);
  }, [onClose]);

  // Handle click outside
  const handleClickOutside = useCallback((e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      handleClose();
    }
  }, [handleClose]);

  // Handle escape key and animations
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.addEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'hidden';
      // Trigger the animation
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 10);
      return () => clearTimeout(timer);
    } else {
      document.body.style.overflow = 'auto';
      setIsVisible(false);
    }

    // Cleanup
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, handleClose, handleClickOutside]);

  if (!isOpen) return null;

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-200 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(4px)',
      }}
      onClick={handleClickOutside}
    >
      <div
        ref={modalRef}
        className={`w-full ${sizeClasses[size]} bg-white dark:bg-gray-800 rounded-xl shadow-2xl transform transition-all duration-200 ${
          isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-t-xl">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            {title}
          </h3>
          <button
            onClick={handleClose}
            className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        
        {/* Content */}
        <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 200px)' }}>
          <div className="space-y-4">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

// Note Form Component with enhanced styling and validation
const NoteForm = ({ onSubmit, onCancel, isSubmitting = false, initialData = null }) => {
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    content: initialData?.content || '',
    isShared: initialData?.isShared || false
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { user } = useAuth();

  // Handle form field changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.content.trim()) {
      newErrors.content = 'Note content is required';
    }
    
    if (formData.title.length > 100) {
      newErrors.title = 'Title must be less than 100 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitted(true);
    onSubmit({
      title: formData.title.trim() || 'Untitled Note',
      content: formData.content.trim(),
      isShared: formData.isShared,
      userId: user?.id,
      createdAt: new Date().toISOString()
    });
  };

  // Reset form after successful submission
  useEffect(() => {
    if (!isSubmitting && isSubmitted) {
      setFormData({
        title: '',
        content: '',
        isShared: false
      });
      setIsSubmitted(false);
    }
  }, [isSubmitting, isSubmitted]);

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="note-title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Title <span className="text-gray-500 font-normal">(optional)</span>
        </label>
        <input
          id="note-title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          className={`w-full px-4 py-2 rounded-lg border ${
            errors.title ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
          } focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors bg-white dark:bg-gray-700 text-gray-900 dark:text-white`}
          placeholder="Note title"
          disabled={isSubmitting}
          maxLength={100}
          autoFocus
        />
        <div className="flex justify-between mt-1">
          {errors.title ? (
            <p className="text-sm text-red-600 dark:text-red-400">{errors.title}</p>
          ) : (
            <div></div>
          )}
          <span className="text-xs text-gray-500">
            {formData.title.length}/100
          </span>
        </div>
      </div>
      
      <div>
        <div className="flex items-center justify-between mb-1">
          <label htmlFor="note-content" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Content <span className="text-red-500">*</span>
          </label>
          <div className="flex items-center space-x-2">
            <span className="text-xs text-gray-500">
              {formData.content.length}/5000
            </span>
          </div>
        </div>
        <textarea
          id="note-content"
          name="content"
          value={formData.content}
          onChange={handleChange}
          className={`w-full px-4 py-3 rounded-lg border ${
            errors.content ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
          } focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors bg-white dark:bg-gray-700 text-gray-900 dark:text-white min-h-[150px]`}
          placeholder="Write your note here..."
          disabled={isSubmitting}
          maxLength={5000}
          required
        />
        {errors.content && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.content}</p>
        )}
      </div>
      
      <div className="flex items-center p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
        <div className="flex items-center h-5">
          <input
            id="note-shared"
            name="isShared"
            type="checkbox"
            checked={formData.isShared}
            onChange={handleChange}
            className="h-4 w-4 rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500 bg-white dark:bg-gray-700"
            disabled={isSubmitting}
          />
        </div>
        <label htmlFor="note-shared" className="ml-3">
          <span className="block text-sm font-medium text-gray-700 dark:text-gray-300">Share with team</span>
          <span className="block text-xs text-gray-500 dark:text-gray-400">
            {formData.isShared 
              ? 'This note will be visible to all team members' 
              : 'Only you will be able to see this note'}
          </span>
        </label>
      </div>

      <div className="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-3 pt-4 border-t border-gray-200 dark:border-gray-700 mt-6">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isSubmitting}
          className="w-full sm:w-auto"
        >
          Cancel
        </Button>
        <Button 
          type="submit" 
          disabled={!formData.content.trim() || isSubmitting}
          className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Saving...
            </>
          ) : (
            'Save Note'
          )}
        </Button>
      </div>
    </form>
  );
};  

// Schedule Form Component
const ScheduleForm = ({ onSubmit, onCancel, isSubmitting = false, initialData = null }) => {
  const [title, setTitle] = useState(initialData?.title || '');
  const [date, setDate] = useState(initialData?.date || '');
  const [time, setTime] = useState(initialData?.time || '');
  const [description, setDescription] = useState(initialData?.description || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !date) return;
    
    const event = {
      title: title.trim(),
      date,
      time: time || '00:00',
      description: description.trim()
    };
    
    onSubmit(event);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="eventTitle" className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">
          Event Title *
        </label>
        <input
          id="eventTitle"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          placeholder="Meeting with team"
          required
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="eventDate" className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">
            Date *
          </label>
          <input
            id="eventDate"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            required
            min={new Date().toISOString().split('T')[0]}
          />
        </div>
        
        <div>
          <label htmlFor="eventTime" className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">
            Time
          </label>
          <input
            id="eventTime"
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
      </div>
      
      <div>
        <label htmlFor="eventDescription" className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">
          Description (optional)
        </label>
        <textarea
          id="eventDescription"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent min-h-[80px]"
          placeholder="Add details about the event..."
        />
      </div>
      
      <div className="flex justify-end space-x-2 pt-2">
        <Button 
          type="button" 
          variant="outline"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        <Button 
          type="submit" 
          disabled={!title.trim() || !date || isSubmitting}
        >
          {isSubmitting ? 'Scheduling...' : 'Schedule Event'}
        </Button>
      </div>
    </form>
  );
};

// Task Form Component with enhanced styling and validation
const TaskForm = ({ onSubmit, onCancel, isSubmitting = false, initialData = null }) => {
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    dueDate: initialData?.dueDate || '',
    priority: initialData?.priority || 'medium',
    description: initialData?.description || ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Handle form field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Task title is required';
    }
    
    if (formData.dueDate && new Date(formData.dueDate) < new Date().setHours(0, 0, 0, 0)) {
      newErrors.dueDate = 'Due date cannot be in the past';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitted(true);
    onSubmit({
      title: formData.title.trim(),
      description: formData.description.trim(),
      dueDate: formData.dueDate || null,
      priority: formData.priority,
      completed: false,
    });
  };

  // Reset form after successful submission
  useEffect(() => {
    if (!isSubmitting && isSubmitted) {
      setFormData({
        title: '',
        dueDate: '',
        priority: 'medium',
        description: ''
      });
      setIsSubmitted(false);
    }
  }, [isSubmitting, isSubmitted]);

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="task-title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Task Title <span className="text-red-500">*</span>
        </label>
        <input
          id="task-title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          className={`w-full px-4 py-2 rounded-lg border ${
            errors.title ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
          } focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors bg-white dark:bg-gray-700 text-gray-900 dark:text-white`}
          placeholder="What needs to be done?"
          disabled={isSubmitting}
          autoFocus
        />
        {errors.title && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.title}</p>
        )}
      </div>
      
      <div>
        <label htmlFor="task-description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Description
        </label>
        <textarea
          id="task-description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={3}
          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          placeholder="Add more details about this task..."
          disabled={isSubmitting}
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="due-date" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Due Date
          </label>
          <input
            id="due-date"
            name="dueDate"
            type="date"
            value={formData.dueDate}
            onChange={handleChange}
            min={new Date().toISOString().split('T')[0]}
            className={`w-full px-4 py-2 rounded-lg border ${
              errors.dueDate ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
            } focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors bg-white dark:bg-gray-700 text-gray-900 dark:text-white`}
            disabled={isSubmitting}
          />
          {errors.dueDate && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.dueDate}</p>
          )}
        </div>
        
        <div>
          <label htmlFor="priority" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Priority
          </label>
          <div className="relative">
            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="appearance-none w-full px-4 py-2 pr-8 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              disabled={isSubmitting}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700 dark:text-gray-300">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-3 pt-4 border-t border-gray-200 dark:border-gray-700 mt-6">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isSubmitting}
          className="w-full sm:w-auto"
        >
          Cancel
        </Button>
        <Button 
          type="submit" 
          disabled={!formData.title.trim() || isSubmitting}
          className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Adding Task...
            </>
          ) : (
            'Add Task'
          )}
        </Button>
      </div>
    </form>
  );
};

// Deal Form Component
const DealForm = ({ onSubmit, onCancel, isSubmitting = false, deal }) => {
  const [formData, setFormData] = useState({
    deal_name: deal?.deal_name || '',
    deal_update: deal?.deal_update || ''
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.deal_name.trim()) return;
    
    const submissionData = {
      deal_name: formData.deal_name.trim(),
      deal_update: formData.deal_update.trim()
    };
    
    onSubmit(submissionData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label 
          htmlFor="deal_name" 
          className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
        >
          Deal Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="deal_name"
          value={formData.deal_name}
          onChange={handleChange}
          className={`w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors bg-white dark:bg-gray-700 text-gray-900 dark:text-white`}
          placeholder="Enter deal name"
          required
          disabled={isSubmitting}
          autoFocus
        />
      </div>
      
      <div>
        <div className="flex items-center justify-between mb-1">
          <label 
            htmlFor="deal_update" 
            className="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Update
          </label>
        </div>
        <textarea
          id="deal_update"
          value={formData.deal_update}
          onChange={handleChange}
          rows={4}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors bg-white dark:bg-gray-700 text-gray-900 dark:text-white min-h-[100px]"
          placeholder="Enter deal update or notes"
          disabled={isSubmitting}
        />
      </div>
      
      <div className="flex justify-end space-x-3 pt-2">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isSubmitting}
          className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500/50 transition-colors"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isSubmitting || !formData.deal_name.trim()}
          className={`px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors rounded-md ${
            isSubmitting || !formData.deal_name.trim() ? 'opacity-70 cursor-not-allowed' : ''
          }`}
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {deal ? 'Updating...' : 'Creating...'}
            </>
          ) : deal ? 'Update Deal' : 'Create Deal'}
        </Button>
      </div>
    </form>
  );
};
function Dashboard() {
  const { user } = useAuth();
  const { todos = [], loading: todosLoading, addTodo, toggleTodo } = useSafeTodos();
  const { notes = [], loading: notesLoading = false, createNote, updateNote } = useSafeNotes();
  const { toast } = useToast();
  const { deals = [], loading: dealsLoading = false, addDeal } = useDeals();
  const modalRef = useRef(null);
  const navigate = useNavigate();
  
  // State for modals and editing
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isDealModalOpen, setIsDealModalOpen] = useState(false);
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [editingDeal, setEditingDeal] = useState(null);
  const [showQuickActions, setShowQuickActions] = useState(false);
  const [noteToEdit, setNoteToEdit] = useState(null);
  
  // Reset form states when modals close
  const resetFormStates = useCallback(() => {
    if (!isTaskModalOpen) {
      // Reset task form state if needed
    }
    if (!isNoteModalOpen) {
      setNoteToEdit(null);
    }
    if (!isDealModalOpen) {
      setEditingDeal(null);
    }
  }, [isTaskModalOpen, isNoteModalOpen, isDealModalOpen]);
  
  // Clean up on unmount
  useEffect(() => {
    return () => {
      resetFormStates();
    };
  }, [resetFormStates]);

  // Handle editing a deal
  const handleEditDeal = (deal) => {
    setEditingDeal(deal);
    setIsDealModalOpen(true);
  };

  // Handle note creation/update
  const handleCreateNote = async (noteData) => {
    setIsSubmitting(true);
    try {
      if (noteToEdit?.id) {
        // Update existing note
        await updateNote(noteToEdit.id, {
          ...noteData,
          id: noteToEdit.id,
          updatedAt: new Date().toISOString()
        });
        toast.success('Note updated successfully!', {
          duration: 3000
        });
      } else {
        // Create new note
        await createNote({
          ...noteData,
          userId: user?.id,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        });
        toast.success('Note created successfully!', {
          duration: 3000
        });
      }
      return true;
    } catch (error) {
      console.error('Error saving note:', error);
      toast.error(`Failed to ${noteToEdit?.id ? 'update' : 'create'} note. Please try again.`, {
        duration: 3000
      });
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };
  
  // Handle edit note
  const handleEditNote = (note) => {
    setNoteToEdit(note);
    setIsNoteModalOpen(true);
  };

  // Handle schedule submission
  const handleScheduleEvent = async (eventData) => {
    if (!eventData) {
      console.error('No event data provided');
      return;
    }
    
    try {
      setIsSubmitting(true);
      
      // In a real app, you would make an API call here
      // For example: await api.scheduleEvent(eventData);
      
      // Simulate API call with timeout
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Log the event data for debugging
      console.log('Event scheduled successfully:', eventData);
      
      // Show success message using the toast context
      toast.success(`Event "${eventData.title}" scheduled for ${eventData.date}`, {
        duration: 5000
      });
      
      // Close the modal after a short delay to allow the toast to be seen
      setTimeout(() => {
        setIsScheduleModalOpen(false);
      }, 500);
      
    } catch (error) {
      console.error('Error scheduling event:', error);
      
      // Show error message using the toast context
      toast.error('Failed to schedule event. Please try again.', {
        duration: 5000
      });
    } finally {
      // Always ensure submitting is set to false
      setIsSubmitting(false);
    }
  };

  // Handle task creation
  const handleCreateTask = async (taskData) => {
    try {
      setIsSubmitting(true);
      await addTodo({
        ...taskData,
        userId: user?.id,
        createdAt: new Date().toISOString(),
      });
      toast.success('Task created successfully!', {
        duration: 3000
      });
      setIsTaskModalOpen(false);
    } catch (error) {
      console.error('Error creating task:', error);
      toast.error('Failed to create task. Please try again.', {
        duration: 3000
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle deal creation
  const handleCreateDeal = async (dealData) => {
    setIsSubmitting(true);
    try {
      // In a real app, you would call your API here
      console.log('Creating deal:', dealData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Add the new deal to the local state
      const newDeal = {
        id: Date.now().toString(),
        deal_name: dealData.deal_name,
        deal_update: dealData.deal_update,
        account: dealData.account,
        contact: dealData.contact,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      
      addDeal(newDeal);
      toast.success('Deal created successfully!', {
        duration: 3000
      });
      setIsDealModalOpen(false);
    } catch (error) {
      console.error('Error creating deal:', error);
      toast.error('Failed to create deal. Please try again.', {
        duration: 3000
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle deal update
  const handleUpdateDeal = async (updatedDealData) => {
    if (!editingDeal) return;
    
    setIsSubmitting(true);
    try {
      // In a real app, you would call your API here
      console.log('Updating deal:', updatedDealData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Update the deal in the local state
      const updatedDeal = {
        ...editingDeal,
        ...updatedDealData,
        updated_at: new Date().toISOString()
      };
      
      // In a real app, you would update the deal in your state management
      // For now, we'll just log it
      console.log('Updated deal:', updatedDeal);
      
      toast.success('Deal updated successfully!', {
        duration: 3000
      });
      
      setIsDealModalOpen(false);
      setEditingDeal(null);
    } catch (error) {
      console.error('Error updating deal:', error);
      toast.error('Failed to update deal. Please try again.', {
        duration: 3000
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle quick actions
  const handleQuickAction = useCallback((action) => {
    // Reset any existing form states
    resetFormStates();
    
    switch(action) {
      case 'task':
      case 'newTask':
        setIsTaskModalOpen(true);
        break;
      case 'newDeal':
        setEditingDeal(null);
        setIsDealModalOpen(true);
        break;
      case 'note':
      case 'newNote':
        setNoteToEdit(null);
        setIsNoteModalOpen(true);
        break;
      case 'schedule':
        setIsScheduleModalOpen(true);
        break;
      default:
        toast.info(`Action '${action}' is not implemented yet.`, {
          duration: 3000
        });
    }
  }, [toast, resetFormStates]);
  
  // Process todos
  const pendingTodos = todos.filter(todo => !todo.completed).length;
  const completedTodos = todos.filter(todo => todo.completed).length;
  const completionPercentage = todos.length > 0 
    ? Math.round((completedTodos / todos.length) * 100) 
    : 0;
    
  // Process deals
  const recentDeals = [...deals]
    .sort((a, b) => new Date(b.updated_at || b.created_at) - new Date(a.updated_at || a.created_at))
    .slice(0, 5);
  
  // Get recent notes (last 3)
  const recentNotes = [...notes]
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 3);

  // Get upcoming holidays (next 3)
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Reset time to start of day for accurate comparison
  
  const upcomingHolidays = [...holidays]
    .filter(holiday => {
      const holidayDate = new Date(holiday.date);
      holidayDate.setHours(0, 0, 0, 0);
      return holidayDate >= today;
    })
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
        </div>
        <div className="relative">
          <Button 
            variant="outline"
            className="flex items-center gap-2"
            onClick={() => setShowQuickActions(!showQuickActions)}
          >
            <span>Quick Actions</span>
            <ChevronDown size={16} className={`transition-transform ${showQuickActions ? 'rotate-180' : ''}`} />
          </Button>
          {showQuickActions && (
            <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-black text-white border border-border z-10">
              <div className="py-1 bg-black rounded-md">
                <button
                  onClick={() => {
                    handleQuickAction('note');
                    setShowQuickActions(false);
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-white hover:bg-gray-800 flex items-center"
                >
                  <FilePlus className="h-4 w-4 mr-2" />
                  Quick Note
                </button>
                <div className="h-px bg-gray-700 my-1"></div>
                <button
                  onClick={() => {
                    handleQuickAction('task');
                    setShowQuickActions(false);
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-white hover:bg-gray-800 flex items-center"
                >
                  <PlusCircle className="h-4 w-4 mr-2" />
                  New Task
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
        {/* Left Column */}
        <div className="space-y-6 lg:col-span-2">
          {/* Stats Grid */}
          <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
            <Card className="hover:border-primary-500/30 transition-colors h-full">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-muted-foreground">Pending Tasks</h3>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-3xl font-bold">{todosLoading ? '...' : pendingTodos}</span>
                    <p className="text-sm text-muted-foreground mt-1">
                      {completedTodos} of {todos.length} completed
                    </p>
                  </div>
                  <Link to="/todos" className="text-sm text-primary-500 hover:underline self-end">
                    View all
                  </Link>
                </div>
              </div>
            </Card>

            <Card className="hover:border-green-500/30 transition-colors h-full">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-muted-foreground">Task Completion</h3>
                  <CheckCircle className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="space-y-3">
                  <div className="text-3xl font-bold">{completionPercentage}%</div>
                  <div className="h-2 w-full bg-background-light rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-green-500 transition-all duration-500"
                      style={{ width: `${completionPercentage}%` }}
                    />
                  </div>
                </div>
              </div>
            </Card>

            <Card className="hover:border-blue-500/30 transition-colors h-full">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-muted-foreground">Notes</h3>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-3xl font-bold">{notesLoading ? '...' : notes.length}</span>
                    <p className="text-sm text-muted-foreground mt-1">
                      {recentNotes.length} recent
                    </p>
                  </div>
                  <Link to="/notes" className="text-sm text-primary-500 hover:underline self-end">
                    View all
                  </Link>
                </div>
              </div>
            </Card>


          </div>

          {/* Recent Notes & Upcoming Tasks */}
          <div className="grid gap-4 md:grid-cols-2">
            {/* Enhanced Recent Notes Card */}
            <Card className="h-full flex flex-col">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Recent Notes</CardTitle>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-8 px-2.5 text-primary-500 hover:text-primary-600 dark:text-primary-400 dark:hover:text-primary-300"
                    asChild
                  >
                    <Link to="/notes/new" className="flex items-center gap-1">
                      <Plus size={16} />
                      <span>New Note</span>
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="flex-1 overflow-y-auto">
                {recentNotes.length > 0 ? (
                  <div className="space-y-3">
                    {recentNotes.map((note) => {
                      const title = note.title || note.content.split('\n')[0] || 'Untitled Note';
                      const content = note.title 
                        ? note.content 
                        : note.content.split('\n').slice(1).join('\n');
                      const preview = content.length > 0 
                        ? content.split('\n')[0].substring(0, 100) + (content.length > 100 ? '...' : '')
                        : 'No content';
                      
                      return (
                        <Link 
                          key={note.id} 
                          to={`/notes/${note.id}`}
                          className="block group"
                        >
                          <div className="p-3 rounded-lg transition-colors group-hover:bg-accent/50">
                            <div className="flex justify-between items-start gap-2">
                              <h3 className="font-medium text-foreground line-clamp-1">
                                {title}
                              </h3>
                              <span className="text-xs text-muted-foreground whitespace-nowrap mt-0.5">
                                {formatDistanceToNow(new Date(note.updated_at || note.created_at), { addSuffix: true })}
                              </span>
                            </div>
                            {content && (
                              <p className="text-sm text-muted-foreground line-clamp-2 mt-1.5">
                                {preview}
                              </p>
                            )}
                            <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                              <span className="inline-flex items-center">
                                <FileText className="h-3 w-3 mr-1" />
                                {note.is_shared ? 'Shared' : 'Private'}
                              </span>
                              <span>•</span>
                              <span>
                                {format(new Date(note.updated_at || note.created_at), 'MMM d, yyyy')}
                              </span>
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center py-8 px-4 text-center">
                    <div className="w-12 h-12 rounded-full bg-accent/50 flex items-center justify-center mb-3">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <h3 className="font-medium text-foreground mb-1">No notes yet</h3>
                    <p className="text-sm text-muted-foreground mb-4 max-w-xs">
                      Create your first note to get started
                    </p>
                    <Button 
                      asChild 
                      size="sm" 
                      className="rounded-full px-4"
                    >
                      <Link to="/notes/new">
                        <Plus size={16} className="mr-1.5" />
                        New Note
                      </Link>
                    </Button>
                  </div>
                )}
              </CardContent>
              {recentNotes.length > 0 && (
                <CardFooter className="border-t border-border/50 pt-3">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="w-full text-primary-500 hover:text-primary-600 dark:text-primary-400 dark:hover:text-primary-300"
                    asChild
                  >
                    <Link to="/notes" className="flex items-center justify-center">
                      View all notes
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              )}
            </Card>

            {/* Upcoming Tasks Card - Filling remaining space */}
            <Card className="h-full">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Upcoming Tasks</CardTitle>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-8 px-2.5 text-primary-500 hover:text-primary-600 dark:text-primary-400 dark:hover:text-primary-300"
                    asChild
                  >
                    <Link to="/todos/new" className="flex items-center gap-1">
                      <Plus size={16} />
                      <span>New</span>
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {todosLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
                  </div>
                ) : todos.length > 0 ? (
                  <div className="space-y-3">
                    {todos.slice(0, 8).map((todo) => (
                      <div 
                        key={todo.id} 
                        className="p-3 rounded-lg border border-border/50 bg-background/30 hover:bg-background/50 transition-colors"
                      >
                        <div className="flex items-start gap-3">
                          <input 
                            type="checkbox" 
                            checked={todo.completed}
                            onChange={() => toggleTodo(todo.id)}
                            className="mt-0.5 h-4 w-4 rounded border-border text-primary-500 focus:ring-primary-500"
                          />
                          <div className="flex-1 min-w-0">
                            <p className={`text-sm ${todo.completed ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                              {todo.content}
                            </p>
                            {todo.due_date && (
                              <div className="mt-2 pt-2 border-t border-border/30 flex items-center justify-between">
                                <span className="text-xs text-muted-foreground">
                                  Due: {format(new Date(todo.due_date), 'MMM d, yyyy')}
                                </span>
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  className="h-6 w-6 text-muted-foreground hover:text-foreground hover:bg-foreground/10"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    // Handle edit todo
                                  }}
                                >
                                  <Pencil className="h-3.5 w-3.5" />
                                  <span className="sr-only">Edit task</span>
                                </Button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center py-8 px-4 text-center">
                    <div className="w-12 h-12 rounded-full bg-accent/50 flex items-center justify-center mb-3">
                      <CheckSquare className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <h3 className="font-medium text-foreground mb-1">No tasks yet</h3>
                    <p className="text-sm text-muted-foreground mb-4 max-w-xs">
                      Create your first task to get started
                    </p>
                    <Button 
                      asChild 
                      size="sm" 
                      className="rounded-full px-4"
                    >
                      <Link to="/todos/new">
                        <Plus size={16} className="mr-1.5" />
                        New Task
                      </Link>
                    </Button>
                  </div>
                )}
              </CardContent>
              {todos.length > 0 && (
                <CardFooter className="border-t border-border/50 pt-3">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="w-full text-primary-500 hover:text-primary-600 dark:text-primary-400 dark:hover:text-primary-300"
                    asChild
                  >
                    <Link to="/todos" className="flex items-center justify-center">
                      View all tasks
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              )}
            </Card>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* World Clock */}
          <WorldClock />

          {/* Upcoming Holidays */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Upcoming Holidays</CardTitle>
              <Button variant="ghost" size="sm" className="text-primary-500 hover:text-primary-400" asChild>
                <Link to="/calendar">
                  View All <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingHolidays.map((holiday, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary-500/10 flex flex-col items-center justify-center">
                      <div className="text-xs text-primary-400">
                        {format(holiday.date, 'MMM')}
                      </div>
                      <div className="text-lg font-medium text-primary-500">
                        {format(holiday.date, 'd')}
                      </div>
                    </div>
                    <div>
                      <p className="font-medium text-sm">{holiday.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {format(holiday.date, 'EEEE, MMM d, yyyy')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Task Creation Modal */}
      <Modal 
        isOpen={isTaskModalOpen} 
        onClose={() => {
          setIsTaskModalOpen(false);
          // Add any cleanup here if needed
        }}
        title="Create New Task"
        size="md"
      >
        <TaskForm 
          onSubmit={async (data) => {
            await handleCreateTask(data);
            setIsTaskModalOpen(false);
          }} 
          onCancel={() => setIsTaskModalOpen(false)}
          isSubmitting={isSubmitting}
        />
      </Modal>

      {/* Deal Form Modal */}
      <Modal 
        isOpen={isDealModalOpen} 
        onClose={() => {
          setIsDealModalOpen(false);
          setEditingDeal(null);
        }} 
        title={editingDeal ? 'Update Deal' : 'Add New Deal'}
        size="lg"
      >
        <DealForm 
          onSubmit={async (data) => {
            if (editingDeal) {
              await handleUpdateDeal(data);
            } else {
              await handleCreateDeal(data);
            }
            setIsDealModalOpen(false);
            setEditingDeal(null);
          }} 
          onCancel={() => {
            setIsDealModalOpen(false);
            setEditingDeal(null);
          }}
          isSubmitting={isSubmitting}
          deal={editingDeal}
        />
      </Modal>

      {/* Note Creation Modal */}
      <Modal 
        isOpen={isNoteModalOpen} 
        onClose={() => {
          setIsNoteModalOpen(false);
          // Add any cleanup here if needed
        }}
        title={noteToEdit ? 'Edit Note' : 'Create New Note'}
        size="lg"
      >
        <NoteForm 
          onSubmit={async (data) => {
            await handleCreateNote(data);
            setIsNoteModalOpen(false);
            setNoteToEdit(null);
          }} 
          onCancel={() => {
            setIsNoteModalOpen(false);
            setNoteToEdit(null);
          }}
          isSubmitting={isSubmitting}
          initialData={noteToEdit}
        />
      </Modal>

      {/* Schedule Event Modal */}
      <Modal 
        isOpen={isScheduleModalOpen} 
        onClose={() => {
          setIsScheduleModalOpen(false);
          // Add any cleanup here if needed
        }}
        title="Schedule an Event"
        size="lg"
      >
        <ScheduleForm 
          onSubmit={async (data) => {
            await handleScheduleEvent(data);
            setIsScheduleModalOpen(false);
          }} 
          onCancel={() => setIsScheduleModalOpen(false)}
          isSubmitting={isSubmitting}
        />
      </Modal>
    </div>
  );
}

export default Dashboard;

import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTodos } from '../../hooks/useTodos';
import TodoForm from './TodoForm';
import TodoList from './TodoList';
import { Button } from '../../components/ui/Button';
import { Plus } from 'lucide-react';

const Todos = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { todos, loading, error } = useTodos();
  const [showForm, setShowForm] = useState(false);

  // Check if we should show the form based on URL or navigation state
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const shouldShowForm = searchParams.get('new') === 'true' || 
                         location.state?.showNewTodoForm;
    
    if (shouldShowForm) {
      setShowForm(true);
      // Replace the URL to remove the query param
      navigate(location.pathname, { replace: true });
    }
  }, [location, navigate]);

  if (loading) return <div className="p-4">Loading tasks...</div>;
  if (error) return <div className="p-4 text-red-500">Error: {error.message}</div>;

  return (
    <div className="space-y-6 p-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Tasks</h2>
        {!showForm && (
          <Button 
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2"
          >
            <Plus size={16} />
            <span>New Task</span>
          </Button>
        )}
      </div>
      
      {showForm && (
        <div className="bg-background-light/5 p-4 rounded-lg border border-border/50">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium">New Task</h3>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setShowForm(false)}
              className="text-muted-foreground hover:text-foreground"
            >
              ✕
            </Button>
          </div>
          <TodoForm onSuccess={() => setShowForm(false)} />
        </div>
      )}
      
      <div className={showForm ? 'opacity-50 pointer-events-none' : ''}>
        <TodoList todos={todos} />
      </div>
    </div>
  );
};

export default Todos;

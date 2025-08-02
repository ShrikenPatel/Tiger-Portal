import { Suspense, lazy, useContext, useEffect } from 'react';

import { useSidebar } from './hooks/useSidebar';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import './App.css';

// Context Providers
import { AuthContext, AuthProvider } from './contexts/AuthContext';
import { ToastProvider } from './contexts/ToastContext';
import ThemeProvider from './providers/ThemeProvider';
import { NotesProvider } from './contexts/NotesContext';
import { TodoProvider } from './contexts/TodoContext';
import { DealProvider } from './contexts/DealContext';
import { QuickLinksProvider } from './contexts/QuickLinksContext';

import { UserRoleProvider } from './contexts/UserRoleContext';

// Components

import { ErrorBoundary } from './components/ErrorBoundary';
import { NetworkErrorBoundary } from './components/NetworkErrorBoundary';
import { CalendarErrorBoundary } from './features/calendar/CalendarErrorBoundary';
import { PageLoader } from './components/LoadingSpinner';
import Sidebar from './components/ui/Sidebar';
import { TooltipProvider } from './components/ui/tooltip';

// Lazy load pages for better performance
const Login = lazy(() => import('./pages/Login'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Register = lazy(() => import('./pages/Register'));
const Notes = lazy(() => import('./features/notes/Notes'));
const Todos = lazy(() => import('./features/todos/Todos'));
const Deals = lazy(() => import('./features/deals/Deals'));
// Import QuickLinks with error boundary and suspense
const QuickLinks = lazy(() => {
  return new Promise((resolve) => {
    import('./features/quick-links/QuickLinks')
      .then(module => {
        resolve(module);
      })
      .catch(error => {
        console.error('Error loading QuickLinks:', error);
        // Return a fallback component or handle the error appropriately
        resolve({ default: () => <div>Error loading Quick Links. Please try again later.</div> });
      });
  });
});
const SimpleCalendar = lazy(() => import('./features/calendar/SimpleCalendar'));
const WorldClock = lazy(() => import('./features/world-clock/WorldClock'));
const Settings = lazy(() => import('./features/settings/Settings'));

// Private route component
const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  
  if (loading) {
    return <PageLoader />;
  }

  return user ? children : <Navigate to="/login" replace />;
};

// Layout for authenticated routes
const AppLayout = () => {
  const { isCollapsed, toggleSidebar, expandedCategories, toggleCategory } = useSidebar();
  
  // Calculate sidebar width and content margin
  const sidebarWidth = isCollapsed ? 'w-16' : 'w-64';
  const contentMargin = isCollapsed ? 'ml-16' : 'ml-64';
  
  return (
    <ErrorBoundary>
      <NetworkErrorBoundary>
        <div className="relative flex h-screen w-full overflow-hidden">
          {/* Sidebar with smooth transitions */}
          <div 
            className={`fixed top-0 left-0 bottom-0 z-40 ${sidebarWidth}`}
          >
            <Sidebar 
              isCollapsed={isCollapsed} 
              toggleSidebar={toggleSidebar}
              expandedCategories={expandedCategories}
              toggleCategory={toggleCategory}
            />
          </div>
          
          {/* Main content area */}
          <div 
            className={`flex-1 min-w-0 ${contentMargin}`}
          >
            <main className="h-full w-full overflow-y-auto">
              <div className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
                <Suspense fallback={<PageLoader />}>
                  <div 
                    className="rounded-lg p-6 shadow-xl hover:shadow-2xl backdrop-blur-sm"
                  >
                    <Outlet />
                  </div>
                </Suspense>
              </div>
            </main>
            
            {/* Footer */}
            <footer className="py-4 px-6 border-t">
              <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
                <p className="text-sm">
                  &copy; {new Date().getFullYear()} Tiger Advisory. All rights reserved.
                </p>
                <div className="mt-2 md:mt-0 flex space-x-4">
                  <a href="#" className="text-sm hover:underline">
                    Privacy Policy
                  </a>
                  <a href="#" className="text-sm hover:underline">
                    Terms of Service
                  </a>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </NetworkErrorBoundary>
    </ErrorBoundary>
  );
};

// Layout for authentication pages (login/register)
const AuthLayout = () => {
  return (
    <ErrorBoundary>
      <NetworkErrorBoundary>
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="w-full max-w-md p-8 rounded-lg">
            <Suspense fallback={<PageLoader />}>
              <Outlet />
            </Suspense>
          </div>
        </div>
      </NetworkErrorBoundary>
    </ErrorBoundary>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <ThemeProvider>
          <AuthProvider>
            <UserRoleProvider>
              <ToastProvider>
                <NetworkErrorBoundary>
                  <QuickLinksProvider>
                    <NotesProvider>
                      <TodoProvider>
                        <DealProvider>
                          <TooltipProvider>
                            <Routes>
                              <Route path="/auth" element={<AuthLayout />}>
                                <Route path="login" element={<Login />} />
                                <Route path="register" element={<Register />} />
                              </Route>
                              <Route path="/" element={<PrivateRoute><AppLayout /></PrivateRoute>}>
                                <Route index element={<Dashboard />} />
                                <Route path="dashboard" element={<Dashboard />} />
                                <Route path="notes" element={<Notes />} />
                                <Route path="todos" element={<Todos />} />
                                <Route path="deals" element={<Deals />} />
                                <Route path="quick-links" element={<QuickLinks />} />
                                <Route path="calendar" element={<CalendarErrorBoundary><SimpleCalendar /></CalendarErrorBoundary>} />
                                <Route path="world-clock" element={<WorldClock />} />
                                <Route path="settings" element={<Settings />} />
                              </Route>
                              <Route path="*" element={<Navigate to="/" replace />} />
                            </Routes>
                          </TooltipProvider>
                        </DealProvider>
                      </TodoProvider>
                    </NotesProvider>
                  </QuickLinksProvider>
                </NetworkErrorBoundary>
              </ToastProvider>
            </UserRoleProvider>
          </AuthProvider>
        </ThemeProvider>
      </Router>
    </ErrorBoundary>
  );
}

export default App;

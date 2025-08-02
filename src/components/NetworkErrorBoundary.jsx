import { useEffect, useState } from 'react';
import { AlertCircle, Wifi, WifiOff } from 'lucide-react';
import { Button } from './ui/Button';
import { useToast } from '../contexts/ToastContext';

export const NetworkErrorBoundary = ({ children }) => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const { toast } = useToast();

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      toast({
        title: 'Back online',
        description: 'Your connection has been restored.',
        variant: 'default',
      });
    };

    const handleOffline = () => {
      setIsOnline(false);
      toast({
        title: 'Connection lost',
        description: 'Please check your internet connection.',
        variant: 'destructive',
      });
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [toast]);

  if (!isOnline) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center bg-background p-4 text-center">
        <div className="mb-6 animate-pulse">
          <WifiOff className="h-16 w-16 text-destructive" />
        </div>
        <h1 className="mb-2 text-2xl font-bold text-foreground">
          No Internet Connection
        </h1>
        <p className="mb-6 max-w-md text-muted-foreground">
          Please check your network connection and try again.
        </p>
        <Button
          variant="outline"
          onClick={() => window.location.reload()}
          className="gap-2"
        >
          <Wifi className="h-4 w-4" />
          Retry Connection
        </Button>
      </div>
    );
  }

  return children;
};

export const withNetworkBoundary = (WrappedComponent) => {
  return (props) => (
    <NetworkErrorBoundary>
      <WrappedComponent {...props} />
    </NetworkErrorBoundary>
  );
};

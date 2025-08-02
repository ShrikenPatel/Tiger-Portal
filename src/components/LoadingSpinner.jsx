import { Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';

export const LoadingSpinner = ({
  className,
  size = 'md',
  text = 'Loading...',
  fullScreen = false,
}) => {
  const sizes = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-8 w-8',
    xl: 'h-12 w-12',
  };

  const spinner = (
    <div className={cn('flex flex-col items-center justify-center', className)}>
      <Loader2
        className={cn(
          'animate-spin text-primary',
          sizes[size] || sizes.md
        )}
      />
      {text && (
        <span className="mt-2 text-sm text-muted-foreground">{text}</span>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="flex h-screen w-screen items-center justify-center">
        {spinner}
      </div>
    );
  }

  return spinner;
};

export const PageLoader = ({ text = 'Loading page...' }) => (
  <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
    <LoadingSpinner size="lg" text={text} />
  </div>
);

export const InlineLoader = ({ className }) => (
  <div className={cn('inline-flex items-center gap-2', className)}>
    <LoadingSpinner size="sm" className="h-4 w-4" />
    <span className="text-sm">Loading...</span>
  </div>
);

export const ButtonLoader = ({ text = 'Processing...' }) => (
  <div className="flex items-center gap-2">
    <Loader2 className="h-4 w-4 animate-spin" />
    {text}
  </div>
);

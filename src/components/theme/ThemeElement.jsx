import { cn } from '../../lib/utils';
import { useThemeStyles } from '../../hooks/useThemeStyles';

/**
 * ThemeElement Component
 * Applies theme-specific styles to its children
 */
const ThemeElement = ({
  as: Component = 'div',
  variant = 'default',
  className,
  children,
  ...props
}) => {
  const { getCardClasses, getTextClass } = useThemeStyles();
  
  const baseClasses = 'rounded-lg p-4 transition-colors';
  
  const variantClasses = {
    card: getCardClasses('default'),
    'card-outline': getCardClasses('outline'),
    'card-elevated': getCardClasses('elevated'),
    'text-primary': getTextClass('primary'),
    'text-secondary': getTextClass('secondary'),
    'text-muted': getTextClass('muted'),
    'text-accent': getTextClass('accent'),
    'text-destructive': getTextClass('destructive'),
  };
  
  return (
    <Component 
      className={cn(
        baseClasses,
        variantClasses[variant] || '',
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
};

export default ThemeElement;

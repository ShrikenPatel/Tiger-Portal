import { useThemeContext } from '../context/ThemeContext';

/**
 * Custom hook for accessing theme-specific styles and classes
 * @returns {Object} Theme-specific styles and utility functions
 */
export function useThemeStyles() {
  const { theme, isTactical } = useThemeContext();
  
  /**
   * Get the appropriate background color class
   * @param {string} type - The type of background (e.g., 'primary', 'secondary')
   * @returns {string} The appropriate CSS class
   */
  const getBgClass = (type = 'default') => {
    if (isTactical) {
      return `bg-tactical-${type}`;
    }
    return `bg-${theme}-${type}`;
  };
  
  /**
   * Get the appropriate text color class
   * @param {string} type - The type of text (e.g., 'primary', 'secondary')
   * @returns {string} The appropriate CSS class
   */
  const getTextClass = (type = 'default') => {
    if (isTactical) {
      return `text-tactical-${type}`;
    }
    return `text-${theme}-${type}`;
  };
  
  /**
   * Get the appropriate border color class
   * @param {string} type - The type of border (e.g., 'primary', 'secondary')
   * @returns {string} The appropriate CSS class
   */
  const getBorderClass = (type = 'default') => {
    if (isTactical) {
      return `border-tactical-${type}`;
    }
    return `border-${theme}-${type}`;
  };
  
  /**
   * Get the appropriate button classes
   * @param {string} variant - The button variant (e.g., 'primary', 'secondary', 'outline')
   * @param {string} size - The button size (e.g., 'sm', 'md', 'lg')
   * @returns {string} The appropriate CSS classes
   */
  const getButtonClasses = (variant = 'primary', size = 'md') => {
    const baseClasses = 'inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';
    
    const sizeClasses = {
      sm: 'h-9 px-3 text-sm',
      md: 'h-10 py-2 px-4',
      lg: 'h-11 px-8 text-lg',
    };
    
    const variantClasses = {
      primary: isTactical 
        ? 'bg-tactical-primary text-white hover:bg-tactical-primary/90 focus:ring-tactical-accent' 
        : `bg-${theme}-primary text-${theme}-primary-foreground hover:bg-${theme}-primary/90 focus:ring-${theme}-primary`,
      
      secondary: isTactical
        ? 'bg-tactical-surface text-tactical-text hover:bg-tactical-surface/80 border border-tactical-border focus:ring-tactical-accent'
        : `bg-${theme}-secondary text-${theme}-secondary-foreground hover:bg-${theme}-secondary/80 focus:ring-${theme}-secondary`,
      
      outline: isTactical
        ? 'border border-tactical-border bg-transparent hover:bg-tactical-surface/50 text-tactical-text focus:ring-tactical-accent'
        : `border border-${theme}-border bg-transparent hover:bg-${theme}-accent/50 text-${theme}-foreground focus:ring-${theme}-primary`,
      
      ghost: isTactical
        ? 'hover:bg-tactical-surface/50 text-tactical-text focus:ring-tactical-accent'
        : `hover:bg-${theme}-accent/50 text-${theme}-foreground focus:ring-${theme}-primary`,
      
      link: isTactical
        ? 'text-tactical-primary underline-offset-4 hover:underline focus:ring-tactical-accent'
        : `text-${theme}-primary underline-offset-4 hover:underline focus:ring-${theme}-primary`,
    };
    
    return `${baseClasses} ${sizeClasses[size] || sizeClasses.md} ${variantClasses[variant] || variantClasses.primary}`;
  };
  
  /**
   * Get the appropriate card classes
   * @param {string} variant - The card variant (e.g., 'default', 'outline')
   * @returns {string} The appropriate CSS classes
   */
  const getCardClasses = (variant = 'default') => {
    const baseClasses = 'rounded-lg transition-all duration-200';
    
    const variantClasses = {
      default: isTactical
        ? 'bg-tactical-surface border border-tactical-border shadow-tactical'
        : `bg-${theme}-card text-${theme}-card-foreground shadow`,
      
      outline: isTactical
        ? 'border border-tactical-border'
        : `border border-${theme}-border`,
      
      elevated: isTactical
        ? 'bg-tactical-surface/80 backdrop-blur-sm border border-tactical-border/50 shadow-lg'
        : `bg-${theme}-card/80 backdrop-blur-sm border border-${theme}-border/50 shadow-lg`,
    };
    
    return `${baseClasses} ${variantClasses[variant] || variantClasses.default}`;
  };
  
  return {
    theme,
    isTactical,
    getBgClass,
    getTextClass,
    getBorderClass,
    getButtonClasses,
    getCardClasses,
  };
}

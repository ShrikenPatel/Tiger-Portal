import { useEffect } from 'react';
import { useTheme } from '../hooks/useTheme';
import ThemeContext from '../context/ThemeContext';

/**
 * Theme Provider Component
 * Wraps the application to provide theme context and initialization
 */
const ThemeProvider = ({ children }) => {
  const theme = useTheme();
  
  // Initialize theme on mount
  useEffect(() => {
    // Apply theme styles to document
    if (theme.isTactical) {
      document.documentElement.classList.add('tactical-theme');
      document.documentElement.classList.remove('light', 'dark');
    } else {
      document.documentElement.classList.remove('tactical-theme');
      document.documentElement.classList.add(theme.theme);
    }
    
    // Add theme class to body for global styles
    document.body.className = theme.isTactical 
      ? 'bg-tactical-bg' 
      : `bg-${theme.theme}-bg`;
      
    // Ensure text is always visible with good contrast
    document.documentElement.style.setProperty('--color-text', '#000000');
    document.documentElement.style.setProperty('--color-text-secondary', '#1A1A1A');
    document.documentElement.style.setProperty('--color-text-tertiary', '#333333');
      
  }, [theme.theme, theme.isTactical]);
  
  // Only render children once theme is initialized
  if (!theme.isMounted) {
    return null;
  }
  
  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;

import { useTheme } from '../contexts/ThemeContext';
import { useEffect } from 'react';

/**
 * Theme Toggle Component
 * Toggles between light and dark themes with orange color scheme
 */
const ThemeToggle = ({ className = '' }) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  // Log theme changes for debugging
  useEffect(() => {
    console.log('Current theme:', theme);
  }, [theme]);

  // Get theme icon based on current theme
  const getThemeIcon = () => {
    return isDark ? (
      // Moon icon for dark mode
      <svg 
        className="w-5 h-5 text-orange-300" 
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth={2} 
          d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" 
        />
      </svg>
    ) : (
      // Sun icon for light mode
      <svg 
        className="w-5 h-5 text-orange-600" 
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth={2} 
          d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" 
        />
      </svg>
    );
  };

  return (
    <button
      onClick={toggleTheme}
      className={`p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 transition-colors ${
        isDark 
          ? 'text-orange-300 hover:bg-orange-900/20' 
          : 'text-orange-600 hover:bg-orange-100'
      } ${className}`}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      {getThemeIcon()}
    </button>
  );
};

export default ThemeToggle;

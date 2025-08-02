import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { applyTacticalTheme, getCurrentTheme, saveThemePreference } from '../theme/theme-utils';

// Create context with default values
const ThemeContext = createContext({
  theme: 'dark',
  isDarkMode: true,
  isMounted: false,
  toggleTheme: () => {},
  setTheme: (theme) => {},
  toggleDarkMode: () => {},
});

// Custom hook to use the theme context
export const useThemeContext = () => useContext(ThemeContext);

// Theme provider component
export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  // Initialize theme on mount
  useEffect(() => {
    const savedTheme = getCurrentTheme();
    setTheme(savedTheme);
    setIsDarkMode(savedTheme === 'dark');
    applyTacticalTheme(savedTheme);
    setIsMounted(true);
  }, []);

  // Toggle between light and dark mode
  const toggleDarkMode = useCallback(() => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    setIsDarkMode(newTheme === 'dark');
    applyTacticalTheme(newTheme);
    saveThemePreference(newTheme);
  }, [theme]);

  // Set a specific theme
  const setThemeMode = useCallback((newTheme) => {
    setTheme(newTheme);
    setIsDarkMode(newTheme === 'dark');
    applyTacticalTheme(newTheme);
    saveThemePreference(newTheme);
  }, []);

  // Toggle between tactical and standard theme
  const toggleTheme = useCallback(() => {
    const newTheme = theme === 'tactical' ? (isDarkMode ? 'dark' : 'light') : 'tactical';
    setTheme(newTheme);
    setIsDarkMode(newTheme === 'dark' || newTheme === 'tactical');
    applyTacticalTheme(newTheme);
    saveThemePreference(newTheme);
  }, [theme, isDarkMode]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isDarkMode,
        isMounted,
        toggleTheme,
        setTheme: setThemeMode,
        toggleDarkMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

// Higher-order component for class components
export const withTheme = (Component) => {
  return function WithThemeComponent(props) {
    const theme = useThemeContext();
    return <Component {...props} themeContext={theme} />;
  };
};

// Default export for backward compatibility
export default ThemeContext;

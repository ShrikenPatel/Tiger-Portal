import { useState, useEffect, useCallback } from 'react';
import { 
  applyTacticalTheme, 
  getCurrentTheme, 
  saveThemePreference,
  toggleTacticalTheme as toggleTacticalThemeUtil
} from '../theme/theme-utils';

/**
 * Custom hook for managing theme state and functionality
 * @returns {Object} Theme state and utility functions
 */
export function useTheme() {
  const [theme, setTheme] = useState('tactical');
  const [isTactical, setIsTactical] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  
  // Initialize theme on mount
  useEffect(() => {
    const currentTheme = getCurrentTheme();
    setTheme(currentTheme);
    setIsTactical(currentTheme === 'tactical');
    setIsMounted(true);
    
    // Apply the theme
    if (currentTheme === 'tactical') {
      applyTacticalTheme(true);
    } else {
      applyTacticalTheme(false);
      document.documentElement.classList.add(currentTheme);
    }
  }, []);
  
  // Toggle between tactical and standard theme
  const toggleTactical = useCallback(() => {
    setTheme(prevTheme => {
      const newTheme = toggleTacticalThemeUtil(prevTheme);
      const isNewTactical = newTheme === 'tactical';
      setIsTactical(isNewTactical);
      applyTacticalTheme(isNewTactical);
      
      // Remove any existing theme classes
      document.documentElement.classList.remove('light', 'dark');
      
      // If not tactical, add the appropriate theme class
      if (!isNewTactical) {
        document.documentElement.classList.add(newTheme);
      }
      
      return newTheme;
    });
  }, []);
  
  // Set a specific theme
  const setThemePreference = useCallback((newTheme) => {
    if (!['light', 'dark', 'tactical'].includes(newTheme)) {
      console.warn(`Invalid theme: ${newTheme}. Must be 'light', 'dark', or 'tactical'`);
      return;
    }
    
    setTheme(newTheme);
    const isNewTactical = newTheme === 'tactical';
    setIsTactical(isNewTactical);
    saveThemePreference(newTheme);
    applyTacticalTheme(isNewTactical);
    
    // Remove any existing theme classes
    document.documentElement.classList.remove('light', 'dark');
    
    // If not tactical, add the appropriate theme class
    if (!isNewTactical) {
      document.documentElement.classList.add(newTheme);
    }
  }, []);
  
  // Toggle between light and dark mode (when not in tactical mode)
  const toggleDarkMode = useCallback(() => {
    if (isTactical) return;
    
    setTheme(prevTheme => {
      const newTheme = prevTheme === 'light' ? 'dark' : 'light';
      saveThemePreference(newTheme);
      
      // Toggle the theme class
      document.documentElement.classList.remove(prevTheme);
      document.documentElement.classList.add(newTheme);
      
      return newTheme;
    });
  }, [isTactical]);
  
  return {
    theme,
    isTactical,
    isMounted,
    toggleTactical,
    setTheme: setThemePreference,
    toggleDarkMode,
  };
}

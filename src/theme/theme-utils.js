/**
 * Theme Utilities
 * Provides helper functions for working with the tactical theme
 */

/**
 * Applies the theme to the document
 * @param {string} theme - The theme to apply ('light', 'dark', or 'tactical')
 */
export function applyTacticalTheme(theme = 'dark') {
  const root = document.documentElement;
  
  // Remove all theme classes first
  root.classList.remove('light', 'dark', 'tactical-theme', 'orange-theme');
  
  if (theme === 'tactical') {
    root.classList.add('tactical-theme');
    
    // Original Tactical Theme Colors
    const tacticalTheme = {
      'bg': '#0F172A',        // Dark blue-gray
      'surface': '#1E293B',   // Slightly lighter blue-gray
      'primary': '#3B82F6',   // Blue-500
      'secondary': '#64748B', // Slate-500
      'accent': '#8B5CF6',    // Violet-500
      'text': '#F8FAFC',      // Almost white
      'text-secondary': '#94A3B8', // Slate-400
      'border': '#334155',    // Slate-700
      'success': '#10B981',   // Emerald-500
      'warning': '#F59E0B',   // Amber-500
      'danger': '#EF4444',    // Red-500
    };
    
    Object.entries(tacticalTheme).forEach(([key, value]) => {
      root.style.setProperty(`--tactical-${key}`, value);
    });
  } else if (theme === 'orange') {
    root.classList.add('orange-theme');
    
    // Orange Theme Colors
    const orangeTheme = {
      'bg': '#1A120B',
      'surface': '#2A1E11',
      'primary': '#FF6B00',
      'secondary': '#FF8C42',
      'accent': '#FFB347',
      'text': '#FFFFFF',
      'text-secondary': '#E0E0E0',
      'border': '#3A2A16',
      'success': '#10B981',
      'warning': '#FF4136',
      'danger': '#EF4444',
    };
    
    Object.entries(orangeTheme).forEach(([key, value]) => {
      root.style.setProperty(`--${key}`, value);
    });
  } else {
    // Original Light Theme Colors
    const lightTheme = {
      'bg': '#FFFFFF',
      'surface': '#F8F9FA',
      'primary': '#3B82F6',   // Blue-500
      'secondary': '#64748B', // Slate-500
      'accent': '#8B5CF6',    // Violet-500
      'text': '#1E293B',      // Slate-800
      'text-secondary': '#64748B', // Slate-500
      'border': '#E2E8F0',    // Slate-200
      'success': '#10B981',   // Emerald-500
      'warning': '#F59E0B',   // Amber-500
      'danger': '#EF4444',    // Red-500
    };

    // Original Dark Theme Colors
    const darkTheme = {
      'bg': '#0F172A',        // Slate-900
      'surface': '#1E293B',   // Slate-800
      'primary': '#60A5FA',   // Blue-400
      'secondary': '#94A3B8', // Slate-400
      'accent': '#A78BFA',    // Violet-400
      'text': '#F8FAFC',      // Slate-50
      'text-secondary': '#94A3B8', // Slate-400
      'border': '#334155',    // Slate-700
      'success': '#34D399',   // Emerald-400
      'warning': '#FBBF24',   // Amber-400
      'danger': '#F87171',    // Red-400
    };
    
    const themeVars = theme === 'light' ? lightTheme : darkTheme;
    
    // Apply the selected theme variables
    Object.entries(themeVars).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });
    
    // Add the theme class
    root.classList.add(theme);
  }
}

/**
 * Gets the current theme from localStorage or system preference
 * @returns {string} The current theme ('light', 'dark', or 'tactical')
 */
export function getCurrentTheme() {
  if (typeof window === 'undefined') return 'light';
  
  // Check for saved theme preference
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) return savedTheme;
  
  // Default to light theme regardless of system preference
  return 'light';
}

/**
 * Saves the current theme preference to localStorage
 * @param {string} theme - The theme to save ('light', 'dark', or 'tactical')
 */
export function saveThemePreference(theme) {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem('theme', theme);
  } catch (error) {
    console.warn('Failed to save theme preference:', error);
  }
}

/**
 * Initializes the theme based on saved preference or system settings
 */
export function initializeTheme() {
  if (typeof window === 'undefined') return;
  
  const theme = getCurrentTheme();
  const root = document.documentElement;
  
  // Remove all theme classes first
  root.classList.remove('light', 'dark', 'tactical-theme');
  
  if (theme === 'tactical') {
    applyTacticalTheme(true);
  } else {
    // Force light theme if not in tactical mode
    root.classList.add('light');
    applyTacticalTheme(false);
  }
  
  // Disable system theme changes to maintain light mode
  // If you want to re-enable system theme detection in the future, uncomment the following:
  /*
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  const handleSystemThemeChange = (e) => {
    if (!localStorage.getItem('theme')) {
      // Always use light theme regardless of system preference
      root.classList.remove('light', 'dark');
      root.classList.add('light');
      applyTacticalTheme(false);
    }
  };
  
  // Add event listener for system theme changes
  if (mediaQuery.addEventListener) {
    mediaQuery.addEventListener('change', handleSystemThemeChange);
  } else {
    mediaQuery.addListener(handleSystemThemeChange);
  }
  */
  
  // Cleanup function (kept for future use if system theme detection is re-enabled)
  return () => {
    // No-op for now since we're not using system theme detection
  };
}

/**
 * Toggles between tactical and standard theme
 * @param {string} currentTheme - The current theme
 * @returns {string} The new theme
 */
export function toggleTacticalTheme(currentTheme) {
  const themeOrder = ['light', 'dark', 'tactical', 'orange'];
  const currentIndex = themeOrder.indexOf(currentTheme);
  const nextIndex = (currentIndex + 1) % themeOrder.length;
  const newTheme = themeOrder[nextIndex];
  saveThemePreference(newTheme);
  return newTheme;
}

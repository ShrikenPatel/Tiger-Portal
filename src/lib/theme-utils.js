/**
 * Theme Utilities
 * Helper functions for working with themes
 */

/**
 * Get the theme color value
 * @param {string} theme - The current theme ('light', 'dark', or 'tactical')
 * @param {string} color - The color key (e.g., 'primary', 'background')
 * @returns {string} The CSS variable for the color
 */
export function getThemeColor(theme, color) {
  if (theme === 'tactical') {
    return `var(--tactical-${color})`;
  }
  return `var(--${theme}-${color})`;
}

/**
 * Get the appropriate text color for a background color
 * @param {string} bgColor - The background color in hex, rgb, or hsl
 * @returns {string} 'dark' or 'light' depending on the background color
 */
export function getTextContrast(bgColor) {
  // Remove any alpha channel if present
  const hexColor = bgColor.split(',')[0];
  
  // Convert to RGB
  let r, g, b;
  if (hexColor.startsWith('#')) {
    const hex = hexColor.substring(1);
    r = parseInt(hex.substring(0, 2), 16);
    g = parseInt(hex.substring(2, 4), 16);
    b = parseInt(hex.substring(4, 6), 16);
  } else if (hexColor.startsWith('rgb')) {
    const rgb = hexColor.match(/\d+/g);
    r = parseInt(rgb[0]);
    g = parseInt(rgb[1]);
    b = parseInt(rgb[2]);
  } else {
    // Default to dark text if color format is not recognized
    return 'dark';
  }
  
  // Calculate relative luminance (perceived brightness)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  
  // Return light text for dark backgrounds and vice versa
  return luminance > 0.5 ? 'dark' : 'light';
}

/**
 * Apply theme styles to a DOM element
 * @param {HTMLElement} element - The element to apply styles to
 * @param {string} theme - The current theme
 * @param {Object} styles - The styles to apply
 */
export function applyThemeStyles(element, theme, styles) {
  if (!element) return;
  
  Object.entries(styles).forEach(([property, value]) => {
    if (typeof value === 'object' && value !== null) {
      // Handle nested objects (e.g., pseudo-classes)
      Object.entries(value).forEach(([pseudo, val]) => {
        element.style.setProperty(`--${property}-${pseudo}`, getThemeColor(theme, val));
      });
    } else {
      element.style.setProperty(`--${property}`, getThemeColor(theme, value));
    }
  });
}

/**
 * Generate CSS variables for a theme
 * @param {Object} theme - The theme configuration
 * @returns {string} CSS variables as a string
 */
export function generateThemeVariables(theme) {
  let css = '';
  
  const processObject = (obj, prefix = '') => {
    Object.entries(obj).forEach(([key, value]) => {
      const varName = prefix ? `${prefix}-${key}` : key;
      
      if (typeof value === 'object' && value !== null) {
        processObject(value, varName);
      } else {
        css += `--${varName}: ${value};\n`;
      }
    });
  };
  
  processObject(theme);
  return `:root {\n${css}}`;
}

/**
 * Get the appropriate icon for a theme
 * @param {string} theme - The current theme
 * @returns {JSX.Element} The icon component
 */
export function getThemeIcon(theme) {
  switch (theme) {
    case 'dark':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
        </svg>
      );
    case 'tactical':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.329-.43-.616-1.05-.846-1.66-.158-.421-.3-.877-.37-1.36z" clipRule="evenodd" />
          <path d="M9.663 17h4.673a1 1 0 00.945-1.327 8.001 8.001 0 01-6.227-6.227A1 1 0 007.99 7.5h.01a1 1 0 00.99.99 6 6 0 01-4.12 6.01 1 1 0 00-.327 1.646A1 1 0 005.5 17z" />
        </svg>
      );
    case 'light':
    default:
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
        </svg>
      );
  }
}

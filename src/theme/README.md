# Theme System Documentation

## Overview

The theme system provides a flexible way to manage the visual appearance of the application. It supports three themes:
- **Light**: Default light theme
- **Dark**: Dark mode theme
- **Tactical**: High-contrast theme with a dark navy color palette

## Theme Architecture

### Core Components

1. **ThemeProvider**
   - Wraps the application and provides theme context
   - Handles theme initialization and persistence
   - Applies theme classes to the root element

2. **useTheme Hook**
   - Provides access to theme state and functions
   - Handles theme switching and persistence
   - Returns theme information and utility functions

3. **useThemeStyles Hook**
   - Provides theme-aware styling utilities
   - Generates consistent class names based on the current theme
   - Supports dynamic theming of components

### Theme Structure

```
src/
  theme/
    ThemeProvider.jsx    # Theme provider component
    theme-utils.js       # Theme utility functions
    tactical-theme.css   # Tactical theme styles
  hooks/
    useTheme.js          # Theme context hook
    useThemeStyles.js    # Theme styling hook
  components/
    theme/               # Theme-related components
      ThemeElement.jsx   # Theme-aware element component
  lib/
    theme-utils.js       # Shared theme utilities
```

## Usage

### Setting Up the Theme Provider

Wrap your application with the `ThemeProvider` component:

```jsx
import { ThemeProvider } from './providers/ThemeProvider';

function App() {
  return (
    <ThemeProvider>
      <YourApp />
    </ThemeProvider>
  );
}
```

### Using the Theme Hook

Access theme information and functions in your components:

```jsx
import { useThemeContext } from '../context/ThemeContext';

function MyComponent() {
  const { 
    theme,           // Current theme ('light', 'dark', or 'tactical')
    isTactical,      // Boolean indicating if tactical theme is active
    toggleTactical,  // Function to toggle tactical theme
    toggleDarkMode,  // Function to toggle between light/dark modes
    setTheme         // Function to set a specific theme
  } = useThemeContext();
  
  return (
    <div>
      <button onClick={toggleTactical}>
        {isTactical ? 'Switch to Standard' : 'Activate Tactical Mode'}
      </button>
      <button onClick={toggleDarkMode}>
        {theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      </button>
    </div>
  );
}
```

### Using Theme-Aware Styling

Use the `useThemeStyles` hook to apply theme-aware styles:

```jsx
import { useThemeStyles } from '../hooks/useThemeStyles';

function StyledComponent() {
  const { getButtonClasses } = useThemeStyles();
  
  return (
    <div>
      <button className={getButtonClasses('primary', 'md')}>
        Primary Button
      </button>
      <button className={getButtonClasses('outline', 'sm')}>
        Outline Button
      </button>
    </div>
  );
}
```

### Theme Variables

#### CSS Variables

The theme system uses CSS variables for consistent theming. Here are the main variables:

```css
:root {
  /* Tactical Theme */
  --tactical-bg: #0F172A;
  --tactical-surface: #1E293B;
  --tactical-primary: #1E40AF;
  --tactical-secondary: #1E3A8A;
  --tactical-accent: #3B82F6;
  --tactical-text: #F8FAFC;
  --tactical-text-secondary: #94A3B8;
  --tactical-border: #334155;
  --tactical-success: #10B981;
  --tactical-warning: #F59E0B;
  --tactical-danger: #EF4444;
  
  /* Light/Dark Theme */
  --background: #ffffff;
  --foreground: #0f172a;
  --primary: #3b82f6;
  --primary-foreground: #ffffff;
  --secondary: #f1f5f9;
  --secondary-foreground: #0f172a;
  --muted: #f8fafc;
  --muted-foreground: #64748b;
  --accent: #f1f5f9;
  --accent-foreground: #0f172a;
  --destructive: #ef4444;
  --destructive-foreground: #ffffff;
  --border: #e2e8f0;
  --ring: #94a3b8;
  --radius: 0.5rem;
}

.dark {
  --background: #020617;
  --foreground: #f8fafc;
  --primary: #3b82f6;
  --primary-foreground: #ffffff;
  --secondary: #1e293b;
  --secondary-foreground: #f8fafc;
  --muted: #1e293b;
  --muted-foreground: #94a3b8;
  --accent: #1e293b;
  --accent-foreground: #f8fafc;
  --destructive: #7f1d1d;
  --destructive-foreground: #f8fafc;
  --border: #1e293b;
  --ring: #1e40af;
}
```

## Best Practices

1. **Use Theme Variables**
   Always use theme variables instead of hardcoded colors to ensure consistency and theming support.

2. **Prefer Utility Hooks**
   Use the provided hooks (`useThemeStyles`, `useThemeContext`) instead of directly accessing theme variables.

3. **Test All Themes**
   Ensure your components work well with all three themes (light, dark, and tactical).

4. **Use Semantic Naming**
   Name your theme variables semantically (e.g., `primary`, `danger`) rather than by their color values.

5. **Consider Accessibility**
   Ensure sufficient color contrast and test with different themes to maintain accessibility.

## Adding New Themes

To add a new theme:

1. Add new CSS variables in `tactical-theme.css`
2. Update the theme context to support the new theme
3. Add theme-specific styles in the appropriate component styles
4. Update the theme toggle component to include the new theme

## Troubleshooting

### Theme Not Updating
- Ensure the `ThemeProvider` is properly wrapping your application
- Check for any CSS specificity issues that might be overriding theme styles
- Verify that the theme classes are being applied to the root element

### Inconsistent Styling
- Make sure all components are using the theme variables
- Check for any hardcoded colors in your CSS
- Use the theme utilities consistently across your application

/** @type {import('tailwindcss').Config} */

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  important: true,
  theme: {

    extend: {
      colors: {
        // Orange Theme Colors
        orange: {
          50: '#FFF3E0',
          100: '#FFE0B2',
          200: '#FFCC80',
          300: '#FFB74D',
          400: '#FFA726',
          500: '#FF9800',
          600: '#FB8C00',
          700: '#F57C00',
          800: '#EF6C00',
          900: '#E65100',
        },
        // Background colors
        background: {
          DEFAULT: '#FFF5EE',     // Very light orange tinted white
          secondary: '#FFEDE0',   // Slightly darker background
          tertiary: '#FFE4CC',    // Even darker for contrast
          dark: '#2A1E11',        // Dark brown for dark mode if needed
          light: '#FFF9F5',       // Lightest background
          surface: '#FFEDE0',     // Surface color matching secondary
        },
        // Text colors - Optimized for orange theme
        text: {
          DEFAULT: '#2A1E11',     // Dark brown for main text
          secondary: '#5C4A36',   // Medium brown for secondary text
          tertiary: '#8A7B6A',    // Light brown/gray for tertiary text
          muted: '#A89F94',       // Muted text
          onPrimary: '#FFFFFF',   // White text on primary buttons
        },
        // Border colors
        border: {
          DEFAULT: '#FFD3B6',     // Light orange border
          light: '#FFE4CC',       // Lighter border
          dark: '#FFA05A',        // Darker border for contrast
        },
        // Primary accent colors
        primary: {
          DEFAULT: '#FF6B00',     // Vibrant Orange
          dark: '#E05E00',        // Darker orange for hover
          light: '#FF8C42',       // Lighter orange
          hover: '#E05E00',       // Hover state
        },
        // Secondary colors
        secondary: {
          DEFAULT: '#FF8C42',     // Soft Orange
          dark: '#E07D3A',        // Darker variant
          light: '#FFA366',       // Lighter variant
        },
        // Accent colors
        accent: {
          DEFAULT: '#FFB38A',     // Light Orange
          dark: '#E0A17A',        // Darker variant
          light: '#FFC5A8',       // Lighter variant
        },
        // Status colors - Orange-tinted variants
        success: {
          DEFAULT: '#4CAF50',     // Green (kept for recognition)
          dark: '#3D8B40',
          light: '#81C784',
        },
        warning: {
          DEFAULT: '#FF9800',     // Orange-yellow
          dark: '#F57C00',
          light: '#FFB74D',
        },
        danger: {
          DEFAULT: '#FF5722',     // Orange-red
          dark: '#E64A19',
          light: '#FF8A65',
        },
        info: {
          DEFAULT: '#FFA726',     // Orange-blue
          dark: '#F57C00',
          light: '#FFB74D',
        },
        // Tactical colors
        tactical: {
          bg: '#0A0A0A',
          surface: '#121212',
          primary: '#00F0FF',
          secondary: '#FF2A6D',
          accent: '#39FF14',
          success: '#39FF14',
          warning: '#FFD700',
          danger: '#FF2A6D',
          info: '#00F0FF',
          border: '#2A2A2A',
          'border-light': '#3A3A3A',
        },
      },
      // Background color utilities
      backgroundColor: theme => ({
        ...theme('colors.background'),
        'tactical-bg': theme('colors.background.DEFAULT'),
        'tactical-surface': theme('colors.background.secondary'),
        'tactical-primary': theme('colors.primary.DEFAULT'),
        'tactical-success': theme('colors.success.DEFAULT'),
        'tactical-warning': theme('colors.warning.DEFAULT'),
        'tactical-danger': theme('colors.danger.DEFAULT'),
        'card': theme('colors.cyber.surface-card'),
        'card-hover': theme('colors.cyber.surface-light'),
      }),
      // Text colors
      textColor: theme => ({
        ...theme('colors.text'),
        'tactical-text': theme('colors.cyber.text'),
        'tactical-text-secondary': theme('colors.cyber.text-secondary'),
      }),
      // Border colors
      borderColor: theme => ({
        ...theme('colors.border'),
        'tactical-border': theme('colors.cyber.border'),
        'tactical-border-light': theme('colors.cyber.border-light'),
        'tactical-border-neon': theme('colors.cyber.border-neon'),
        DEFAULT: theme('colors.border.DEFAULT'),
      }),
      // Font families
      fontFamily: {
        sans: ['var(--font-sans, Rajdhani)', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        display: ['var(--font-display, Orbitron)', 'sans-serif'],
        mono: ['var(--font-mono, Roboto Mono)', 'monospace'],
      },
      // Custom box shadow for elevation
      boxShadow: {
        'elevation-1': '0 1px 2px 0 rgba(0, 0, 0, 0.1)',
        'elevation-2': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'elevation-3': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'tactical': '0 4px 6px -1px rgba(0, 0, 0, 0.25), 0 2px 4px -1px rgba(0, 0, 0, 0.2)',
        'tactical-lg': '0 10px 15px -3px rgba(0, 0, 0, 0.3), 0 4px 6px -2px rgba(0, 0, 0, 0.25)',
      },
      // Animations
      keyframes: {
        'accordion-down': {
          from: { height: 0 },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: 0 },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-tactical': {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.7 },
        },
      },
      backgroundImage: {
        'cyber-grid': 'linear-gradient(rgba(0, 240, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 240, 255, 0.1) 1px, transparent 1px)',
        'cyber-grid-thick': 'linear-gradient(rgba(0, 240, 255, 0.15) 2px, transparent 2px), linear-gradient(90deg, rgba(0, 240, 255, 0.15) 2px, transparent 2px)',
        'cyber-scanline': 'linear-gradient(to bottom, transparent, rgba(0, 240, 255, 0.05) 1px, transparent 1px)',
      },
      backgroundSize: {
        'cyber-grid': '40px 40px',
        'cyber-grid-thick': '80px 80px',
        'cyber-scanline': '100% 4px',
      },
      opacity: {
        '15': '0.15',
        '35': '0.35',
        '65': '0.65',
        '85': '0.85',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms')({
      strategy: 'class', // Use class strategy for better control
    }),
    require('@tailwindcss/line-clamp'),
    require('@tailwindcss/aspect-ratio'),
    function({ addBase, theme }) {
      // Add base styles for tactical theme
      addBase({
        '::selection': {
          backgroundColor: theme('colors.tactical.accent'),
          color: theme('colors.white'),
        },
        '::-webkit-scrollbar': {
          width: '8px',
          height: '8px',
        },
        '::-webkit-scrollbar-track': {
          backgroundColor: theme('colors.tactical.surface'),
        },
        '::-webkit-scrollbar-thumb': {
          backgroundColor: theme('colors.tactical.primary'),
          borderRadius: theme('borderRadius.full'),
          '&:hover': {
            backgroundColor: theme('colors.tactical.accent'),
          },
        },
      });
    },
  ],
}

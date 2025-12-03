/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF6B35',
        secondary: '#FF8C42',
        background: '#FFFBF5',
        surface: '#FFFFFF',
        textPrimary: '#2C3E50',
        textSecondary: '#7F8C8D',
        accent: '#F39C12',
        success: '#27AE60',
        error: '#E74C3C',
        warning: '#F39C12',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}


/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
  extend: {
    colors: {
      primary: '#6366f1',   // Indigo
      secondary: '#a855f7', // Purple
      accent: '#ec4899',    // Pink
      dark: '#0f172a',
      light: '#f8fafc'
    },
    fontFamily: {
      sans: ['Inter', 'ui-sans-serif', 'system-ui']
    }
  }
  },
  plugins: [],
};

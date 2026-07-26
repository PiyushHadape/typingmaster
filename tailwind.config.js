/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        background: '#09090B',
        primary: '#6366F1',
        secondary: '#8B5CF6',
        accent: '#22C55E',
        error: '#EF4444',
      },
    },
  },
  plugins: [],
}

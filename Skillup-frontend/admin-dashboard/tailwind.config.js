/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#F0F7FF',
          100: '#E0EFFF',
          200: '#BAE0FF',
          300: '#7CC4FA',
          400: '#38A7F4',
          500: '#0077D4', // UN Blue
          600: '#005FB8',
          700: '#004C99',
          800: '#0A2E5C',
          900: '#071F3D',
        },
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0284c7',
          600: '#0077D4', // UN Blue flagship
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        cyan: {
          glow: '#00E5FF',
        },
        slate: {
          850: '#131d31',
          950: '#070d19',
        },
        success: '#10b981',
        warning: '#f59e0b',
        info: '#06b6d4',
        danger: '#ef4444',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glass-dark': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glow-cyan': '0 0 20px rgba(0, 210, 255, 0.3)',
        'glow-blue': '0 0 20px rgba(0, 119, 212, 0.3)',
      },
    },
  },
  plugins: [],
}

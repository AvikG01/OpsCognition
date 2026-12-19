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
          500: '#0077D4', // Flagship UN Blue
          600: '#005FB8',
          700: '#004C99',
          800: '#0A2E5C',
          900: '#071F3D',
        },
        primary: {
          DEFAULT: '#0077D4',
          50: '#F0F7FF',
          100: '#E0EFFF',
          200: '#BAE0FF',
          500: '#0077D4',
          600: '#005FB8',
          700: '#004C99',
        },
        secondary: {
          DEFAULT: '#00D2FF',
          50: '#F0FDFF',
          100: '#CCF7FE',
          500: '#00D2FF',
        },
        cyan: {
          glow: '#00E5FF',
        },
        sdg: {
          blue: '#0077D4',     // UNESCO SDG 4
          emerald: '#10B981',  // SDG Green
          amber: '#F59E0B',    // Global Milestone Gold
          purple: '#8B5CF6',
        },
        obsidian: '#0B132B',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 119, 212, 0.08)',
        'glass-hover': '0 16px 40px 0 rgba(0, 119, 212, 0.16)',
        'glow-sm': '0 0 15px rgba(0, 210, 255, 0.25)',
        'glow-lg': '0 0 35px rgba(0, 119, 212, 0.35)',
        'card-subtle': '0 4px 20px -2px rgba(15, 23, 42, 0.05)',
      },
      backdropBlur: {
        'xs': '2px',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
      },
      animation: {
        'float-slow': 'float 5s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}

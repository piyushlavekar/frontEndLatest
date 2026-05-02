/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#eef4ff',
          100: '#dbe6ff',
          200: '#bfd2ff',
          300: '#93b2ff',
          400: '#6187ff',
          500: '#3b63ff',
          600: '#2745f5',
          700: '#1f33d4',
          800: '#1f2fab',
          900: '#1e2d87',
        },
        accent: {
          400: '#7c5cff',
          500: '#6a45ff',
          600: '#5a34f5',
        },
        ink: {
          50: '#f6f7fb',
          100: '#eef0f7',
          200: '#dfe3ee',
          300: '#b8bfd1',
          400: '#8089a3',
          500: '#5a6378',
          600: '#3f4556',
          700: '#2a2f3d',
          800: '#181c27',
          900: '#0d1018',
          950: '#070910',
        },
      },
      backgroundImage: {
        'grid-light':
          'linear-gradient(to right, rgba(60, 72, 120, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(60, 72, 120, 0.06) 1px, transparent 1px)',
        'grid-dark':
          'linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
        'radial-brand':
          'radial-gradient(1200px 600px at 20% -10%, rgba(59,99,255,0.35), transparent 60%), radial-gradient(900px 500px at 120% 10%, rgba(124,92,255,0.28), transparent 55%)',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(124,92,255,0.25), 0 20px 50px -20px rgba(59,99,255,0.55)',
        card: '0 20px 40px -24px rgba(10, 15, 40, 0.45)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease forwards',
        float: 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4,0,0.6,1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0, transform: 'translateY(8px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
};

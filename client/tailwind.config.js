/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#7DC244',
          hover: '#6FB83A',
          dark: '#0C4A24',
          forest: '#139B49',
          soft: '#E8F6DC',
          blue: '#2879B6',
          'blue-deep': '#235EAC',
          sky: '#1D9AD4',
          orange: '#EE6A31',
          amber: '#F59E21',
        },
        accent: {
          DEFAULT: '#EE6A31',
          hover: '#D45622',
          soft: '#FDEDE6',
          amber: '#F59E21',
        },
        ink: {
          DEFAULT: '#333842',
          muted: '#58595B',
          faint: '#8A8C8F',
        },
        surface: {
          DEFAULT: '#F6F7F5',
          warm: '#F3F5F2',
        },
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(28px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        countPulse: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.03)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.8s ease-out both',
        fadeIn: 'fadeIn 0.6s ease-out both',
        countPulse: 'countPulse 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

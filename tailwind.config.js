/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f2f5ff',
          100: '#e6ebff',
          200: '#c4d0ff',
          300: '#9ab0ff',
          400: '#6a88ff',
          500: '#4a63ff',
          600: '#2f47f5',
          700: '#2336c6',
          800: '#1f2f9a',
          900: '#1d2b77'
        }
      }
    }
  },
  plugins: []
};

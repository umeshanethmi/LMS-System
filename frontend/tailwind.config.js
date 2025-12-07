/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef7ff',
          100: '#d9ecff',
          200: '#b6d7ff',
          300: '#89bdff',
          400: '#5a9cff',
          500: '#317bff',
          600: '#1c60db',
          700: '#164bb0',
          800: '#153f8c',
          900: '#15366f',
        },
      },
    },
  },
  plugins: [],
};

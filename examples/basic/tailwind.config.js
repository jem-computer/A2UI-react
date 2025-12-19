/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0070f3',
          50: '#e6f1ff',
          100: '#b3d9ff',
          200: '#80c1ff',
          300: '#4da8ff',
          400: '#1a90ff',
          500: '#0070f3',
          600: '#0059c2',
          700: '#004291',
          800: '#002c61',
          900: '#001530',
        },
      },
    },
  },
  plugins: [],
};

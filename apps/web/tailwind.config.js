/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e8eef5',
          100: '#c5d3e6',
          200: '#9fb6d5',
          300: '#7898c4',
          400: '#5a80b7',
          500: '#3d68aa',
          600: '#2d5499',
          700: '#1E3A5F',
          800: '#162d4d',
          900: '#0e1f36',
        },
        accent: {
          50: '#e0f5f3',
          100: '#b3e6e2',
          200: '#80d6cf',
          300: '#4dc6bb',
          400: '#26b9ad',
          500: '#00A896',
          600: '#009788',
          700: '#008578',
          800: '#007367',
          900: '#005449',
        },
      },
    },
  },
  plugins: [],
};

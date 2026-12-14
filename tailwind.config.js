/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F8F7F2',
        mist: '#EEEEEA',
        ink: '#151515',
        lime: {
          DEFAULT: '#C7F36B',
          soft: '#DDF9A6',
          deep: '#A8D94E',
        },
        line: '#E3E1DA',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        site: '1200px',
      },
    },
  },
  plugins: [],
};

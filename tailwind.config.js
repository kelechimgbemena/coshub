/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        espresso: '#3a2418',
        caramel: '#a47248',
        cream: '#fff8ee',
        tan: '#ead7be',
      },
      fontFamily: {
        serifDisplay: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px rgba(58, 36, 24, 0.08)',
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#f0f4ff',
          100: '#dce6ff',
          200: '#b9cdff',
          300: '#86a9ff',
          400: '#4d7bff',
          500: '#1a4fff',
          600: '#0033f5',
          700: '#0028d1',
          800: '#0021a8',
          900: '#001880',
        },
      },
    },
  },
  plugins: [],
}

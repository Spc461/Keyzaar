/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#007BFF',
        'accent': '#00E0C6',
        'secondary': '#111111',
        'highlight': '#F5F5F5',
      },
      fontFamily: {
        'sans': ['Poppins', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      backgroundImage: {
        'gradient': 'linear-gradient(135deg, #007BFF 0%, #00E0C6 100%)',
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      colors: {
        dark: {
          bg: '#0a0a0a',
          card: '#1a1a1a',
          text: '#e4e4e7',
          accent: '#3b82f6',
        },
        light: {
          bg: '#ffffff',
          card: '#f4f4f5',
          text: '#18181b',
          accent: '#2563eb',
        }
      }
    },
  },
  plugins: [],
}


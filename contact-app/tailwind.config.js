/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  darkMode: 'class',

  theme: {
    extend: {
      colors: {
        // 
        lightBackground: '#ffffff',
        darkBackground: '#1a202c',
        lightText: '#1a202c',
        darkText: '#ffffff',
        },
    },
  },
  plugins: [],
}


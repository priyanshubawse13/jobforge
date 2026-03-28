/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ['"DM Sans"', 'system-ui', 'sans-serif'] },
      colors: {
        brand: { 50: '#fef3f0', 100: '#fde2da', 200: '#fbc4b5', 300: '#f79a82', 400: '#f06f4e', 500: '#e84d26', 600: '#d43a18', 700: '#b02d13', 800: '#8f2714', 900: '#742416' },
      }
    },
  },
  plugins: [],
};

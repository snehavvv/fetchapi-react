/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#fb923c', // orange-400
        accent: '#facc15',  // yellow-400
        dark: '#1f2937',    // gray-800
      },
      fontFamily: {
        heading: ['"Poppins"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      spacing: {
        128: '32rem',
      },
      borderRadius: {
        xl: '1.25rem',
      },
      boxShadow: {
        'soft': '0 4px 6px rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [], // 👈 Make sure this is empty or does not include @tailwindcss/line-clamp
};

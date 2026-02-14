/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./index.html",
  ],
  theme: {
    extend: {
      colors: {
        ymButton: '#630C0C',
        ymWhite: '#0052cc',
        ymGold: '#ffc107',
        ymBg: '#f4f7f9',
        ymText: '#212529',
      },
      borderRadius: {
        'ym': '12px',
      }
    },
  },
  plugins: [],
}
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        burgundy: '#580000',
        red: '#b30000',
        black: '#050505',
        white: '#ffffff',
      },
      fontFamily: {
        sans: ['Archivo', 'sans-serif'],
        display: ['BespokeSerif', 'Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}

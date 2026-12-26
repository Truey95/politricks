export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'kith-white': '#ffffff',
        'kith-off': '#f2f2f2',
        'kith-surface': '#f7f7f7',
        'kith-ink': '#333333',
        'kith-black': '#111111',
        'kith-muted': '#666666',
        'kith-border': '#e5e5e5',
        'kith-border-dark': '#d4d4d4',
      },
      fontFamily: {
        sans: ['Montserrat', 'Helvetica Neue', 'Arial', 'sans-serif'],
        serif: ['EB Garamond', 'Georgia', 'serif'],
      },
      letterSpacing: {
        'kith-tight': '0.05em',
        'kith': '0.1em',
        'kith-wide': '0.18em',
        'kith-nav': '0.22em',
      },
    },
  },
  plugins: [],
};

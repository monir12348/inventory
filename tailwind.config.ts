/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // ← এই লাইনটাই dark mode চালু করে 🔥

  content: [
    "./components/**/*.{vue,js,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
  ],

  theme: {
    extend: {
      colors: {
        'text-grey-01': '#5D596C',
        'text-grey-02': '#7D7D7D',
        'text-grey-03': '#212121',
        'text-grey-04': '#201F1F',
        'text-grey-05': '#686666',
        'text-grey-06': '#827D7D',
        'text-grey-07': '#100226',
        'text-white': '#FFFFFF',
        'text-white-01': '#C0BCBC',
        'bg-black-01': '#100226',
        'bg-dark': '#7970A3',
        'bg-white': '#FEFEFE',
        'body-light': '#F2F0F5',
        'body-dark': '#16142C',
      },
    },
  },

  plugins: [],
};

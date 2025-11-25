/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
         colors: {
        picton: '#45B1E8', // Picton Blue
      },
    },
  },
  plugins: [],
};

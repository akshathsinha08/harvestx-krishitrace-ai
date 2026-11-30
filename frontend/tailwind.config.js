/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx,js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1B4332', // Forest Green
          light: '#2D6A4F',
          dark: '#081C15',
        },
        secondary: {
          DEFAULT: '#40916C', // Leaf Green
          light: '#52B786',
          dark: '#2D6A4F',
        },
        background: {
          cream: '#F5F5DC',
          white: '#FFFFFF',
        },
        accent: {
          cream: '#F5F5DC',
          green: '#40916C',
        }
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
    },
  },
  plugins: [],
}

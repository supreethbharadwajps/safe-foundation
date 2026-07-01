/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0f4e4a',
          light: '#1a6b66',
          dark: '#0a3532',
        },
        accent: {
          DEFAULT: '#e67e22',
          light: '#f39c12',
          dark: '#ca6f1e',
        },
        neutral: {
          50: '#faf9f6',
          100: '#f0ede8',
          200: '#e0dad2',
          800: '#2d2a24',
          900: '#1c1a16',
        }
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px rgba(0,0,0,0.06)',
        hover: '0 12px 30px rgba(0,0,0,0.12)',
      },
      borderRadius: {
        card: '1.25rem',
      },
    },
  },
  plugins: [],
}
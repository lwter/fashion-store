/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#fdf8f2',
          100: '#f9edd8',
          200: '#f2d9b0',
          300: '#e8be80',
          400: '#d99a47',
          500: '#c8812a',
          600: '#a8631f',
          700: '#864d1c',
          800: '#6e3f1c',
          900: '#5a341a',
        },
        neutral: {
          50:  '#fafaf9',
          100: '#f5f5f3',
          200: '#e8e8e3',
          300: '#d4d4cc',
          400: '#a8a89e',
          500: '#7a7a70',
          600: '#5a5a52',
          700: '#3d3d38',
          800: '#272724',
          900: '#141412',
        }
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.4s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: {
          DEFAULT: '#050506',
          soft: '#0d0d0f',
          raised: '#161618',
          line: '#232326',
        },
        ember: {
          DEFAULT: '#C11119',
          bright: '#E31B26',
          dim: '#7A0C12',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        wide2: '0.08em',
      },
      backgroundImage: {
        'fade-bottom': 'linear-gradient(180deg, rgba(5,5,6,0) 0%, rgba(5,5,6,0.6) 60%, rgba(5,5,6,1) 100%)',
        'fade-left': 'linear-gradient(90deg, rgba(5,5,6,0.95) 0%, rgba(5,5,6,0.4) 40%, rgba(5,5,6,0) 100%)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-500px 0' },
          '100%': { backgroundPosition: '500px 0' },
        },
      },
      animation: {
        shimmer: 'shimmer 1.6s infinite linear',
      },
    },
  },
  plugins: [],
}

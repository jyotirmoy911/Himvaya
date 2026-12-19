/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        alpine: {
          50: '#eef7ff',
          100: '#dceeff',
          200: '#b8ddff',
          300: '#7fc2ff',
          400: '#3ea0ff',
          500: '#107ed6',
          600: '#0062b8',
          700: '#004c92',
          800: '#023b72',
          900: '#062b52',
          950: '#041a33',
        },
        ice: '#eaf4fe',
      },
      boxShadow: {
        pill: '0 10px 28px -6px rgba(0, 46, 98, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
        card: '0 20px 50px -20px rgba(4, 26, 51, 0.16)',
        'card-hover': '0 28px 60px -18px rgba(0, 76, 146, 0.24)',
        floating: '0 24px 64px -16px rgba(4, 26, 51, 0.25)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'fade-in-up': 'fadeInUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-in': 'fadeIn 0.3s ease-out forwards',
        'scale-in': 'scaleIn 0.32s cubic-bezier(0.22, 1, 0.36, 1) forwards',
      },
    },
  },
  plugins: [],
}

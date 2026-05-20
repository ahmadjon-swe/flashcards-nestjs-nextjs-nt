/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#1a1a2e',
          light: '#2d2d4a',
          muted: '#6b6b8a',
        },
        paper: {
          DEFAULT: '#faf9f6',
          warm: '#f5f0e8',
          cream: '#fffef9',
        },
        accent: {
          DEFAULT: '#e85d26',
          light: '#f07540',
          dark: '#c44a1a',
        },
        sage: {
          DEFAULT: '#4a7c59',
          light: '#6a9e79',
          pale: '#d4e8da',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Georgia', 'serif'],
        mono: ['ui-monospace', 'monospace'],
      },
      boxShadow: {
        brutal: '3px 3px 0px 0px #1a1a2e',
        'brutal-lg': '5px 5px 0px 0px #1a1a2e',
        'brutal-accent': '3px 3px 0px 0px #e85d26',
      },
      keyframes: {
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'slide-up': 'slideUp 0.25s ease-out',
        'fade-in': 'fadeIn 0.2s ease-out',
      },
    },
  },
  plugins: [],
};

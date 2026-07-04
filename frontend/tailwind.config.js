/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        navy: {
          DEFAULT: '#001B44', // primary
          light: '#314671',
        },
        bg: '#F7F9FB',
        surface: '#FFFFFF',
        text: {
          primary: '#191C1E',
          strong: '#00020A',
          secondary: '#44474F',
          muted: '#75777F',
          inactive: '#94A3B8',
        },
        border: {
          DEFAULT: '#C5C6D0',
          soft: '#E0E3E5',
        },
        input: '#F2F4F6',
        accent: {
          blue: '#D8E2FF',
        },
        success: {
          DEFAULT: '#009768',
          bg: '#6FFBBE',
          soft: 'rgba(111,251,190,0.2)',
          dark: '#002214',
        },
        danger: {
          DEFAULT: '#BA1A1A',
          dark: '#93000A',
          soft: '#FFDAD6',
        },
      },
      borderRadius: {
        input: '8px',
        card: '12px',
        pill: '9999px',
      },
      boxShadow: {
        card: '0px 8px 32px rgba(0, 27, 68, 0.04)',
        'card-sm': '0px 4px 24px rgba(0, 27, 68, 0.04)',
        'card-lg': '0px 24px 32px -12px rgba(0, 27, 68, 0.05)',
        nav: '0px -8px 32px rgba(0, 27, 68, 0.05)',
        header: '0px 4px 20px rgba(0, 27, 68, 0.04)',
        button: '0px 4px 12px rgba(0, 27, 68, 0.15)',
      },
      maxWidth: {
        app: '480px',
      },
    },
  },
  plugins: [],
}

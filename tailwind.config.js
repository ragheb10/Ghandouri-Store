/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fef5e7',
          100: '#fde8d1',
          200: '#fbd0a3',
          300: '#f8b075',
          400: '#f59047',
          500: '#f27019',
          600: '#d45a0f',
          700: '#b6450c',
          800: '#983208',
          900: '#7a1f05',
        },
        accent: {
          50: '#faf5f0',
          100: '#f5e8dc',
          200: '#ebd1b9',
          300: '#e1ba96',
          400: '#d7a373',
          500: '#cd8c50',
          600: '#a87040',
          700: '#835430',
          800: '#5e3820',
          900: '#391c10',
        },
        earth: {
          50: '#faf8f5',
          100: '#f5f0e8',
          200: '#ebe1d1',
          300: '#e1d2ba',
          400: '#d7c3a3',
          500: '#cdb48c',
          600: '#a49070',
          700: '#7b6c54',
          800: '#524838',
          900: '#29241c',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

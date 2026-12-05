/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#F5F5F2',
          DEFAULT: '#FF6B00',
          orange: '#FF6B00',
          dark: '#111111',
          text: '#111111',
          secondary: '#666666',
          muted: '#999999',
          border: '#DCDCDC',
          surface: '#FFFFFF',
          card: '#FFFFFF',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Cabinet Grotesk', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'subtle': '0 2px 8px -2px rgba(0, 0, 0, 0.04), 0 1px 4px -1px rgba(0, 0, 0, 0.02)',
        'premium': '0 12px 32px -8px rgba(0, 0, 0, 0.07), 0 4px 12px -2px rgba(0, 0, 0, 0.03)',
        'hover': '0 20px 40px -12px rgba(0, 0, 0, 0.1)',
      }
    },
  },
  plugins: [],
}


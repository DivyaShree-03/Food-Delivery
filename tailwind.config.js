/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        foody: {
          primary: '#FF991C',
          peach: '#FEDCBA',
          cream: '#FFF4E6',
          surface: '#FFF8F0',
          accent: '#FFB357',
          burnt: '#D97706',
          dark: '#1A120D',
          darker: '#2A1B13',
          muted: '#6F574A',
          cardDark: '#231812',
          borderDark: '#38261C',
        },
        cyber: {
          bg: '#1A120D',
          surface: '#231812',
          card: '#2A1B13',
          border: '#38261C',
          muted: '#6F574A',
          cyan: '#FF991C', // Redirect cyan to warm primary orange for backward compatibility
          magenta: '#D97706',
          yellow: '#FFB357',
          green: '#22C55E',
        }
      },
      fontFamily: {
        heading: ['Space Grotesk', 'sans-serif'],
        cyber: ['Orbitron', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow-orange': '0 0 20px rgba(255, 153, 28, 0.35)',
        'glow-orange-sm': '0 0 10px rgba(255, 153, 28, 0.25)',
        'glow-warm': '0 0 20px rgba(217, 119, 6, 0.3)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scanline': 'scanline 8s linear infinite',
        'float': 'float 4s ease-in-out infinite',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}

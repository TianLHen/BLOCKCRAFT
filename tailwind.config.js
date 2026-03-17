/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'mc-grass': '#5D8C2E',
        'mc-grass-dark': '#4A7025',
        'mc-sky': '#7EC0EE',
        'mc-sky-dark': '#5A9FD4',
        'mc-stone': '#2D2D2D',
        'mc-stone-light': '#3D3D3D',
        'mc-diamond': '#5DECF5',
        'mc-diamond-dark': '#3AB8BE',
        'mc-redstone': '#FF3030',
        'mc-redstone-dark': '#CC2626',
        'mc-wood': '#8B5A2B',
        'mc-wood-dark': '#6B4421',
        'mc-gold': '#FFD700',
        'mc-gold-dark': '#CCAC00',
      },
      fontFamily: {
        'pixel': ['"Press Start 2P"', 'monospace'],
        'mono': ['"Roboto Mono"', 'monospace'],
      },
      boxShadow: {
        'pixel': '4px 4px 0px #000000',
        'pixel-sm': '2px 2px 0px #000000',
        'pixel-lg': '6px 6px 0px #000000',
      },
      animation: {
        'bounce-pixel': 'bouncePixel 0.5s ease-in-out',
        'float': 'float 3s ease-in-out infinite',
        'pulse-pixel': 'pulsePixel 2s ease-in-out infinite',
      },
      keyframes: {
        bouncePixel: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulsePixel: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
    },
  },
  plugins: [],
};

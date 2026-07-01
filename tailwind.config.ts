import type { Config } from 'tailwindcss'

export default {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        deepBlue: '#071A3A',
        electricCyan: '#22D3EE',
        emeraldGreen: '#34D399',
        softPurple: '#A78BFA',
      },
      boxShadow: {
        glowCyan: '0 0 24px rgba(34, 211, 238, 0.35)',
        glowPurple: '0 0 30px rgba(167, 139, 250, 0.35)',
        glowGreen: '0 0 28px rgba(52, 211, 153, 0.28)',
      },
      borderRadius: {
        '24': '24px',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        aurora: {
          '0%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(0, 12px, 0) scale(1.03)' },
          '100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.95)', opacity: 0.9 },
          '70%': { transform: 'scale(1.08)', opacity: 0.2 },
          '100%': { transform: 'scale(1.15)', opacity: 0 },
        },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        shimmer: 'shimmer 6s ease-in-out infinite',
        aurora: 'aurora 8s ease-in-out infinite',
        pulseRing: 'pulseRing 2s ease-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config


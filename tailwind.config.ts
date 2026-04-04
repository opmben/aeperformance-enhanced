import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg:        '#0A0A0A',
        surface:   '#111111',
        'surface-2': '#1A1A1A',
        border:    '#2C2C2C',
        accent:    '#E8181E',
        'accent-2': '#FF6B00',
        'text-primary': '#F5F5F5',
        muted:     '#8A8A8A',
      },
      fontFamily: {
        display: ['var(--font-archivo)', 'sans-serif'],
        body:    ['var(--font-dm-sans)', 'sans-serif'],
        mono:    ['var(--font-jetbrains)', 'monospace'],
      },
      fontSize: {
        hero: ['clamp(3.5rem, 8vw, 8rem)', { lineHeight: '0.95', letterSpacing: '-0.03em' }],
        'hero-sm': ['clamp(2.5rem, 6vw, 5rem)', { lineHeight: '1', letterSpacing: '-0.02em' }],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient':   'linear-gradient(135deg, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.6) 60%, rgba(10,10,10,0.3) 100%)',
        'hero-gradient-bottom': 'linear-gradient(to top, rgba(10,10,10,1) 0%, rgba(10,10,10,0.8) 30%, transparent 100%)',
        'card-gradient':   'linear-gradient(145deg, rgba(26,26,26,1) 0%, rgba(17,17,17,1) 100%)',
        'accent-gradient': 'linear-gradient(135deg, #E8181E 0%, #FF6B00 100%)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      animation: {
        'blur-in': 'blur-in 0.8s ease-out forwards',
        'fade-up': 'fade-up 0.7s ease-out forwards',
        'scale-in': 'scale-in 0.7s ease-out forwards',
        'scroll-left': 'scroll-left 30s linear infinite',
        'scroll-right': 'scroll-right 30s linear infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        'blur-in': {
          '0%':   { filter: 'blur(12px)', opacity: '0', transform: 'translateY(8px)' },
          '100%': { filter: 'blur(0)',    opacity: '1', transform: 'translateY(0)' },
        },
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          '0%':   { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'scroll-left': {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'scroll-right': {
          '0%':   { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(232,24,30,0.3)' },
          '50%':       { boxShadow: '0 0 50px rgba(232,24,30,0.7)' },
        },
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.19, 1, 0.22, 1)',
      },
    },
  },
  plugins: [],
}

export default config

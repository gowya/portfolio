import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg:           'rgb(var(--color-bg) / <alpha-value>)',
        'bg-subtle':  'rgb(var(--color-bg-subtle) / <alpha-value>)',
        'bg-card':    'rgb(var(--color-bg-card) / <alpha-value>)',
        surface:      'rgb(var(--color-surface) / <alpha-value>)',
        border:       'rgb(var(--color-border) / <alpha-value>)',
        text:         'rgb(var(--color-text) / <alpha-value>)',
        muted:        'rgb(var(--color-muted) / <alpha-value>)',
        accent:       'rgb(var(--color-accent) / <alpha-value>)',
        'accent-dim': 'rgb(var(--color-accent-dim) / <alpha-value>)',
        ember:        'rgb(var(--color-ember) / <alpha-value>)',
        sienna:       'rgb(var(--color-sienna) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-italiana)', 'Georgia', 'serif'],
      },
      boxShadow: {
        glow: '0 0 40px rgb(var(--color-accent) / 0.15)',
      },
      keyframes: {
        'typing-dot': {
          '0%, 60%, 100%': { transform: 'none', opacity: '0.45' },
          '30%': { transform: 'translateY(-4px)', opacity: '1' },
        },
        'fade-up': {
          from: { transform: 'translateY(4px)', opacity: '0' },
        },
      },
      animation: {
        'typing-dot': 'typing-dot 1.1s ease-in-out infinite',
        'fade-up': 'fade-up 0.25s ease-out',
      },
      fontSize: {
        '7xl': ['4.5rem', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        '8xl': ['6rem', { lineHeight: '1', letterSpacing: '-0.04em' }],
        '9xl': ['8rem', { lineHeight: '0.95', letterSpacing: '-0.05em' }],
      },
    },
  },
  plugins: [],
}

export default config

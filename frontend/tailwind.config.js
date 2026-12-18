/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Plus Jakarta Sans',
          'IBM Plex Sans Arabic',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
        mono: ['JetBrains Mono', 'ui-monospace', 'Menlo', 'monospace'],
      },
      colors: {
        ink: {
          DEFAULT: 'var(--ink)',
          body: 'var(--ink-body)',
          soft: 'var(--ink-soft)',
          muted: 'var(--ink-muted)',
          faint: 'var(--ink-faint)',
        },
        canvas: 'var(--canvas)',
        wallpaper: 'var(--wallpaper)',
        surface: {
          DEFAULT: 'var(--surface)',
          subtle: 'var(--surface-subtle)',
          muted: 'var(--surface-muted)',
        },
        line: {
          DEFAULT: 'var(--line)',
          strong: 'var(--line-strong)',
        },
        brand: {
          DEFAULT: 'var(--brand)',
          strong: 'var(--brand-strong)',
          ink: 'var(--brand-ink)',
          tint: 'var(--brand-tint)',
          soft: 'var(--brand-soft)',
          line: 'var(--brand-line)',
        },
        notice: 'var(--notice)',
        tick: 'var(--tick)',
        danger: {
          DEFAULT: 'var(--danger)',
          tint: 'var(--danger-tint)',
          line: 'var(--danger-line)',
        },
        warning: {
          DEFAULT: 'var(--warning)',
          tint: 'var(--warning-tint)',
          line: 'var(--warning-line)',
        },
      },
      boxShadow: {
        card: '0 2px 5px 0 rgba(11, 20, 26, 0.12)',
        float: '0 12px 28px 0 rgba(11, 20, 26, 0.16)',
        soft: '0 1px 1.5px 0 rgba(11, 20, 26, 0.13)',
        glow: '0 4px 14px 0 rgba(0, 168, 132, 0.28)',
        popover: '0 6px 24px -4px rgba(11, 20, 26, 0.28), 0 2px 6px rgba(11, 20, 26, 0.12)',
      },
      keyframes: {
        'pop-in': {
          from: { opacity: '0', transform: 'translateY(6px) scale(0.92)' },
          to: { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'bounce-dot': {
          '0%, 80%, 100%': { transform: 'translateY(0)', opacity: '0.35' },
          '40%': { transform: 'translateY(-3px)', opacity: '1' },
        },
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(6px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'enter-left': {
          from: { opacity: '0', transform: 'translateX(-10px) translateY(4px)' },
          to: { opacity: '1', transform: 'translateX(0) translateY(0)' },
        },
        'enter-right': {
          from: { opacity: '0', transform: 'translateX(10px) translateY(4px)' },
          to: { opacity: '1', transform: 'translateX(0) translateY(0)' },
        },
      },
      animation: {
        'pop-in': 'pop-in 180ms cubic-bezier(0.2, 0.9, 0.3, 1.25)',
        'fade-up': 'fade-up 260ms ease-out both',
        'bounce-dot': 'bounce-dot 1.4s infinite ease-in-out both',
        'fade-in': 'fade-in 0.25s ease-out',
        'enter-left': 'enter-left 0.28s cubic-bezier(0.22, 1, 0.36, 1) both',
        'enter-right': 'enter-right 0.28s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
};

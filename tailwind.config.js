/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        telemetry: {
          bg: '#070A10',
          panel: '#0E1420',
          card: '#131B2A',
          border: '#1E2B3E',
          hover: '#1B273A',
          text: '#F1F5F9',
          muted: '#94A3B8',
        },
        critical: {
          DEFAULT: '#EF4444',
          light: '#FCA5A5',
          bg: 'rgba(239, 68, 68, 0.12)',
          border: 'rgba(239, 68, 68, 0.4)',
        },
        warning: {
          DEFAULT: '#F59E0B',
          light: '#FDE68A',
          bg: 'rgba(245, 158, 11, 0.12)',
          border: 'rgba(245, 158, 11, 0.4)',
        },
        stable: {
          DEFAULT: '#10B981',
          light: '#A7F3D0',
          bg: 'rgba(16, 185, 129, 0.12)',
          border: 'rgba(16, 185, 129, 0.4)',
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Roboto Mono"', 'Consolas', 'monospace'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'pulse-subtle': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'ping-slow': 'ping 2.5s cubic-bezier(0, 0, 0.2, 1) infinite',
      },
    },
  },
  plugins: [],
}

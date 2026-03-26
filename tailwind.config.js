// tailwind.config.js - Custom Tailwind config for Nexus Hub gaming portal
/** @type {import('tailwindcss').Config} */
export default {
  // Scan all JS/JSX source files for class names
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Custom color palette: deep dark backgrounds + neon accents
      colors: {
        // Dark background layers
        'bg-deep':    '#080c18',
        'bg-surface': '#0d1426',
        'bg-card':    '#111827',
        'bg-elevated':'#161f35',
        // Neon violet accent
        'neon-violet': {
          DEFAULT: '#8b5cf6',
          light:   '#a78bfa',
          dark:    '#6d28d9',
          glow:    '#8b5cf640',
        },
        // Electric blue accent
        'elec-blue': {
          DEFAULT: '#06b6d4',
          light:   '#22d3ee',
          dark:    '#0891b2',
          glow:    '#06b6d440',
        },
        // Text shades
        'text-primary':   '#f1f5f9',
        'text-secondary': '#94a3b8',
        'text-muted':     '#475569',
      },
      // Custom font family (loaded via Google Fonts in index.html)
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      // Extended border radius for Antigravity rounded feel
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      // Custom box shadows for neon glow effects
      boxShadow: {
        'glow-violet': '0 0 20px 4px rgba(139, 92, 246, 0.35)',
        'glow-blue':   '0 0 20px 4px rgba(6, 182, 212, 0.35)',
        'card':        '0 4px 24px 0 rgba(0, 0, 0, 0.5)',
        'sidebar':     '4px 0 24px 0 rgba(0, 0, 0, 0.6)',
      },
      // Subtle backdrop blur helpers
      backdropBlur: {
        xs: '2px',
        glass: '20px',
      },
      // Animation keyframes
      keyframes: {
        pulse_glow: {
          '0%, 100%': { boxShadow: '0 0 8px 2px rgba(139, 92, 246, 0.4)' },
          '50%':       { boxShadow: '0 0 20px 6px rgba(139, 92, 246, 0.7)' },
        },
        ticker: {
          '0%':   { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        pulse_glow: 'pulse_glow 2.5s ease-in-out infinite',
        ticker:     'ticker 25s linear infinite',
      },
    },
  },
  plugins: [],
}

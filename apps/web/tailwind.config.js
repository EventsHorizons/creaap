/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        outfit: ['var(--font-outfit)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        btn: 'var(--btn-radius)',
        'btn-icon': 'var(--btn-radius-icon)',
      },
      boxShadow: {
        'btn-rest': 'var(--btn-shadow-rest)',
        'btn-hover': 'var(--btn-shadow-hover)',
        'btn-primary-hover': 'var(--btn-shadow-primary-hover)',
        'btn-hero-rest': 'var(--btn-shadow-hero-rest)',
        'btn-hero-hover': 'var(--btn-shadow-hero-hover)',
        'btn-fab': 'var(--btn-shadow-fab)',
        'btn-fab-hover': 'var(--btn-shadow-fab-hover)',
        'btn-focus': 'var(--btn-focus-ring)',
        'motion-rest': 'var(--motion-glow-rest)',
        'motion-hover': 'var(--motion-glow-hover)',
        'motion-active': 'var(--motion-glow-active)',
        'motion-magnetic': 'var(--motion-magnetic-glow)',
        'glow-btn-rest': 'var(--glow-btn-rest)',
        'glow-btn-hover': 'var(--glow-btn-hover)',
        'glow-card-rest': 'var(--glow-card-rest)',
        'glow-card-hover': 'var(--glow-card-hover)',
        'glow-input-focus': 'var(--glow-input-focus)',
        'glow-nav-hover': 'var(--glow-nav-hover)',
        'glow-highlight': 'var(--glow-highlight-rest)',
        'glow-highlight-hover': 'var(--glow-highlight-hover)',
      },
      transitionTimingFunction: {
        btn: 'var(--btn-ease)',
        motion: 'var(--motion-ease)',
        glow: 'var(--glow-ease)',
      },
      transitionDuration: {
        btn: 'var(--btn-duration)',
        motion: 'var(--motion-duration)',
        glow: 'var(--glow-duration)',
      },
      colors: {
        ink: '#1E1F25',
        ivory: '#F6F2EC',
        canvas: '#F7F4EE',
        amethyst: { DEFAULT: '#7B61FF', dark: '#8B74FF' },
        coral: { DEFAULT: '#FF6B5B', dark: '#FF7160' },
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#101D30',
          light: '#192A44',
          deep: '#0A1320',
        },
        ivory: {
          DEFAULT: '#F7F5EF',
          muted: '#EAE8E1',
        },
        gold: {
          DEFAULT: '#B79A62',
          soft: '#C9B182',
        },
        charcoal: {
          DEFAULT: '#20252B',
          muted: '#535A63',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', '-apple-system', 'sans-serif'],
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

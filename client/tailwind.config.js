/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        navy: {
          DEFAULT: '#1B3A5C',
          light:   '#2D5F8A',
          dark:    '#0D2137',
          deep:    '#080F1C',
        },
        solar: {
          orange:    '#F97316',
          amber:     '#F59E0B',
          lightblue: '#E8F1FB',
          bg:        '#F0F4F9',
        },
        brand: {
          purple: '#7C3AED',
          green:  '#059669',
          rose:   '#E11D48',
          teal:   '#0D9488',
        },
      },
      boxShadow: {
        card:  '0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.06)',
        hover: '0 8px 30px rgba(0,0,0,0.12)',
        glow:  '0 0 0 3px rgba(249,115,22,0.15)',
      },
      borderRadius: {
        xl:  '12px',
        '2xl': '16px',
        '3xl': '20px',
        '4xl': '24px',
      },
    },
  },
  plugins: [],
};

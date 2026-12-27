/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      colors: {
        // Named after enamel house-number signs. Plate colours carry status.
        enamel: { DEFAULT: '#163f8f', deep: '#0f2d69' },
        vacant: '#17694a',
        repair: '#8c2433',
        wall: '#e6ecf0',
        ink: '#13203a',
        slate: '#4d5b70',
        line: '#bcc8d2',
      },
      fontFamily: {
        sans: ['Barlow', 'system-ui', 'sans-serif'],
        plate: ['"Barlow Condensed"', '"Arial Narrow"', 'sans-serif'],
      },
    },
  },
}

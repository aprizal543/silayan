/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans:  ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        merah:    '#C0392B',
        'merah-dk': '#96281B',
        'merah-lt': '#FDECEA',
        'merah-mid':'#E74C3C',
        emas:     '#B7860B',
        'emas-lt':'#FEF9E7',
        hijau:    '#1E8449',
        'hijau-lt':'#EAFAF1',
        biru:     '#1A5276',
        'biru-lt':'#EBF5FB',
        hitam:    '#1C1C1A',
        'abu-dk': '#4A4A47',
        abu:      '#7A7A76',
        'abu-lt': '#F0EDE6',
        'abu-mid':'#DDD9D0',
        putih:    '#FAFAF7',
        krem:     '#F5F0E8',
      },
      animation: {
        'fade-up':   'fadeUp .25s ease both',
        'pulse-dot': 'pulseDot 2s infinite',
        'rec-pulse': 'recPulse 1s infinite',
        'bounce-dot':'bounceDot 1.2s infinite',
      },
      keyframes: {
        fadeUp:    { from:{ opacity:0, transform:'translateY(8px)' }, to:{ opacity:1, transform:'translateY(0)' } },
        pulseDot:  { '0%,100%':{ opacity:1 }, '50%':{ opacity:.4 } },
        recPulse:  { '0%,100%':{ boxShadow:'0 0 0 0 rgba(192,57,43,.3)' }, '50%':{ boxShadow:'0 0 0 6px rgba(192,57,43,0)' } },
        bounceDot: { '0%,80%,100%':{ transform:'translateY(0)', opacity:.4 }, '40%':{ transform:'translateY(-5px)', opacity:1 } },
      },
    },
  },
  plugins: [],
}

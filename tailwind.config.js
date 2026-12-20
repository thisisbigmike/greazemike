// Tailwind is compiled ahead of time into css/site.css (npm run build:css),
// so visitors download finished CSS instead of compiling it in their browser.
export default {
  content: ['./index.html', './admin.html', './js/**/*.js'],
  // Classes the menu and contact-form scripts add at runtime.
  safelist: ['translate-x-full', 'translate-x-0', 'invisible', 'visible', 'opacity-0', 'opacity-100', 'rotate-90', 'hidden', 'bg-green-900/20', 'text-green-400', 'border-green-700/30', 'bg-red-900/20', 'text-red-400', 'border-red-700/30'],
  theme: {
    fontFamily: {
      sans: ['Manrope', 'sans-serif'],
      serif: ['Playfair Display', 'serif'],
    },
    extend: {
      colors: {
        gold: {
          100: '#A08050', // Light Gold
          200: '#907040', // Mid Gold
          300: '#806030', // Dark Gold/Bronze
        },
        noir: '#0F0C08',
        panel: '#1A1612',
      },
      backgroundImage: {
        'gradient-gold': 'linear-gradient(135deg, #A08050 0%, #806030 100%)',
      },
      transitionProperty: {
        height: 'height, max-height, padding, margin, opacity',
      },
    },
  },
}

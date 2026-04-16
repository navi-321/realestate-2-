/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // New professional palette: Navy/Slate/Coral
        ivory: '#FAFBFC',
        'slate-50': '#F8FAFC',
        'slate-100': '#F1F5F9',
        'slate-200': '#E2E8F0',
        'slate-300': '#CBD5E1',
        'slate-400': '#94A3B8',
        'slate-500': '#64748B',
        'slate-600': '#475569',
        'slate-700': '#334155',
        'slate-800': '#1E293B',
        'slate-900': '#0F172A',
        navy: '#1E3A5F',
        'navy-dark': '#0F172A',
        'navy-light': '#2D4A6F',
        coral: '#E85D4E',
        'coral-light': '#FEF2F2',
        'coral-dark': '#C73E2E',
        ocean: '#3B82F6',
        'ocean-light': '#EFF6FF',
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '8xl': ['6rem', { lineHeight: '1' }],
        '9xl': ['8rem', { lineHeight: '1' }],
      },
      animation: {
        'float': 'floatBadge 4s ease-in-out infinite',
        'float-delayed': 'floatBadge 5s ease-in-out 1.2s infinite',
        'ping': 'ping 1.4s cubic-bezier(0, 0, 0.2, 1) infinite',
        'marquee': 'marqueeScroll 32s linear infinite',
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'soft': '0 4px 24px rgba(30, 41, 59, 0.06)',
        'soft-md': '0 8px 32px rgba(30, 41, 59, 0.08)',
        'soft-lg': '0 16px 48px rgba(30, 41, 59, 0.10)',
        'coral': '0 4px 20px rgba(232, 93, 78, 0.25)',
        'coral-lg': '0 8px 32px rgba(232, 93, 78, 0.35)',
      },
      backgroundImage: {
        'gradient-ivory': 'linear-gradient(180deg, #FAFBFC 0%, #F1F5F9 100%)',
        'gradient-navy': 'linear-gradient(135deg, #0F172A 0%, #1E3A5F 100%)',
        'gradient-coral': 'linear-gradient(135deg, #E85D4E 0%, #F87171 100%)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent:  '#c8ff00',
        accent2: '#ff6b35',
        accent3: '#7b61ff',
        bg:      '#070707',
        surface: '#0f0f0f',
        surface2:'#141414',
      },
      fontFamily: {
        display: ["'Bebas Neue'", 'sans-serif'],
        body:    ["'DM Sans'",    'sans-serif'],
        mono:    ["'Fira Code'",  'monospace'],
        syne:    ["'Syne'",       'sans-serif'],
      },
      borderColor: {
        DEFAULT: 'rgba(255,255,255,0.07)',
      },
      animation: {
        'marquee':    'marqueeScroll 26s linear infinite',
        'blob1':      'blobDrift1 18s ease-in-out infinite alternate',
        'blob2':      'blobDrift2 22s ease-in-out infinite alternate',
        'blob3':      'blobDrift3 14s ease-in-out infinite alternate',
        'pulseDot':   'pulseDot 2s infinite',
        'blinkCaret': 'blinkCaret 0.7s infinite',
        'scanLine':   'scanLine 2s ease-in-out infinite',
        'fadeUp':     'fadeUp 0.7s ease both',
        'glowPulse':  'glowPulse 2s ease-in-out infinite',
        'floatY':     'floatY 4s ease-in-out infinite',
        'spinSlow':   'spinSlow 12s linear infinite',
      },
      keyframes: {
        marqueeScroll: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        blobDrift1: {
          '0%':   { transform: 'translate(0,0) scale(1)' },
          '100%': { transform: 'translate(40px,-30px) scale(1.1)' },
        },
        blobDrift2: {
          '0%':   { transform: 'translate(0,0) scale(1)' },
          '100%': { transform: 'translate(-50px,40px) scale(0.9)' },
        },
        blobDrift3: {
          '0%':   { transform: 'translate(0,0) scale(1)' },
          '100%': { transform: 'translate(30px,50px) scale(1.15)' },
        },
        pulseDot: {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(200,255,0,0.5)' },
          '50%':     { boxShadow: '0 0 0 7px rgba(200,255,0,0)' },
        },
        blinkCaret: {
          '0%,100%': { opacity: 1 },
          '50%':     { opacity: 0 },
        },
        scanLine: {
          '0%':   { left: '-100%' },
          '100%': { left: '100%' },
        },
        fadeUp: {
          from: { opacity: 0, transform: 'translateY(24px)' },
          to:   { opacity: 1, transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%,100%': { opacity: 0.5 },
          '50%':     { opacity: 1 },
        },
        floatY: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(-12px)' },
        },
        spinSlow: {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
}

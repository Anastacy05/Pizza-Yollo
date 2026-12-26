import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // TON TRAVAIL : Personnaliser les couleurs
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
        },
      },
      // Animations personnalisées
      keyframes: {
        morphToGrid: {
          '0%': { 
            transform: 'scale(1) translateY(0)',
            opacity: '1'
          },
          '100%': { 
            transform: 'scale(0.3) translateY(100px)',
            opacity: '0.8'
          },
        },
        morphToFeatured: {
          '0%': { 
            transform: 'scale(1) translateY(0)',
          },
          '100%': { 
            transform: 'scale(1.5) translateY(200px)',
          },
        },
      },
      animation: {
        'morph-grid': 'morphToGrid 0.6s ease-in-out',
        'morph-featured': 'morphToFeatured 0.8s ease-in-out',
      },
    },
  },
  plugins: [],
}
export default config
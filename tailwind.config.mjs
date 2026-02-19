/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'royal-white': {
          DEFAULT: '#FFFFFF',
          light: '#FAFAFA',
          off: '#F5F5F5'
        },
        'royal-blue': {
          DEFAULT: '#1E3A8A',
          dark: '#1E40AF',
          darker: '#1E293B',
          light: '#3B82F6',
          lighter: '#60A5FA'
        },
        'gold': {
          DEFAULT: '#C9A961',
          light: '#D4AF37',
          lighter: '#E5C158',
          dark: '#B8944F',
          accent: '#F4D03F'
        }
      },
      fontFamily: {
        sans: ['Montserrat', 'var(--font-primary)', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        serif: ['Cormorant Garamond', 'var(--font-serif)', 'Georgia', 'serif']
      },
      screens: {
        'xs': '475px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px'
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(201, 169, 97, 0.5)' },
          '100%': { boxShadow: '0 0 20px rgba(201, 169, 97, 0.8), 0 0 30px rgba(201, 169, 97, 0.6)' }
        }
      },
      boxShadow: {
        'glow': '0 0 10px rgba(201, 169, 97, 0.5)',
        'glow-lg': '0 0 20px rgba(201, 169, 97, 0.6)',
        'blue-glow': '0 0 15px rgba(30, 58, 138, 0.4)'
      }
    }
  },
  plugins: []
};


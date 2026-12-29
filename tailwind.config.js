/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class', // Habilitar modo oscuro con clase
  theme: {
    extend: {
      colors: {
        // Colores principales del proyecto
        accent: {
          DEFAULT: '#1a1a1a',
          dark: '#000000',
          light: '#9997b1',
        },
        primary: {
          DEFAULT: '#0a0a0a',
          light: '#2a2a2a',
        },
        action: {
          blue: '#3b82f6',
          'blue-dark': '#2563eb',
        },
        // Grises personalizados
        'gray-custom': {
          DEFAULT: 'rgb(96, 115, 159)',
          light: 'rgb(229, 233, 240)',
          dark: 'rgb(34, 41, 57)',
        },
        // Colores para componentes
        component: {
          bg: 'rgb(31, 41, 55)',
        },
        // Tokens editoriales del blog
        editorial: {
          bg: '#F1F2F4',
          surface: '#FFFFFF',
          ink: '#20242B',
          muted: '#475569',
          brand: '#174EA6',
          'brand-dark': '#103A7E',
          border: '#DCE1E7',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Oxygen',
          'Ubuntu',
          'Cantarell',
          'Open Sans',
          'Helvetica Neue',
          'sans-serif',
        ],
      },
      fontSize: {
        'article-title': '1.5rem',
        'article-excerpt': '1rem',
        'article-meta': '0.9rem',
      },
      borderRadius: {
        sm: '6px',
        DEFAULT: '8px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        'article': '16px',
        'article-sm': '12px',
      },
      boxShadow: {
        card: '0 2px 6px rgba(96, 115, 159, 0.25), 0 8px 24px rgba(96, 115, 159, 0.33), 0 16px 32px rgba(96, 115, 159, 0.33)',
        'card-hover': '0 10px 20px rgba(0, 0, 0, 0.1), 0 7px 7px rgba(0, 0, 0, 0.08)',
        'article': '0 2px 4px rgba(0, 0, 0, 0.05), 0 5px 15px rgba(0, 0, 0, 0.05)',
        'article-hover': '0 10px 20px rgba(0, 0, 0, 0.1), 0 7px 7px rgba(0, 0, 0, 0.08)',
        'article-dark': '0 1px 3px rgba(0, 0, 0, 0.4), 0 1px 2px rgba(0, 0, 0, 0.3)',
        'article-dark-hover': '0 14px 28px rgba(0, 0, 0, 0.6), 0 10px 10px rgba(0, 0, 0, 0.5)',
      },
      spacing: {
        'article-padding': '2rem',
      },
      height: {
        'article-image': '200px',
      },
      maxWidth: {
        'content': '1200px',
      },
      backdropBlur: {
        xs: '2px',
      },
      transitionTimingFunction: {
        'article': 'cubic-bezier(0.25, 0.8, 0.25, 1)',
      },
      keyframes: {
        fadeInUp: {
          'from': { opacity: '0', transform: 'translateY(30px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInUp: {
          'from': { opacity: '0', transform: 'translateY(20px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          'from': { opacity: '0', transform: 'translateX(-30px)' },
          'to': { opacity: '1', transform: 'translateX(0)' },
        },
        fadeInScale: {
          'from': { opacity: '0', transform: 'scale(0.8)' },
          'to': { opacity: '1', transform: 'scale(1)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        floatIcon: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        'fade-in-up': 'fadeInUp 1s ease-out',
        'slide-in-up': 'slideInUp 0.6s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.8s ease-out forwards',
        'fade-in-scale': 'fadeInScale 0.5s ease-out forwards',
        'gradient-shift': 'gradientShift 3s ease infinite',
        'float-icon': 'floatIcon 3s ease-in-out infinite',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
  ],
}

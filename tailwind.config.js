/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#007BFF',
          50: '#E6F0FF',
          100: '#CCE1FF',
          200: '#99C3FF',
          300: '#66A5FF',
          400: '#3387FF',
          500: '#007BFF',
          600: '#0066E6',
          700: '#0052B3',
          800: '#003D80',
          900: '#002952'
        },
        accent: {
          DEFAULT: '#00E0C6',
          50: '#E6FDF9',
          100: '#CCFBF3',
          200: '#99F7E7',
          300: '#66F3DB',
          400: '#33EFCF',
          500: '#00E0C6',
          600: '#00B39E',
          700: '#008776',
          800: '#005A4E',
          900: '#002E27'
        },
        secondary: {
          DEFAULT: '#111111',
          50: '#F2F2F2',
          100: '#E5E5E5',
          200: '#CCCCCC',
          300: '#B2B2B2',
          400: '#999999',
          500: '#7F7F7F',
          600: '#666666',
          700: '#4C4C4C',
          800: '#333333',
          900: '#111111'
        },
        highlight: {
          DEFAULT: '#F5F5F5',
          50: '#FFFFFF',
          100: '#FEFEFE',
          200: '#FCFCFC',
          300: '#FAFAFA',
          400: '#F8F8F8',
          500: '#F5F5F5',
          600: '#C4C4C4',
          700: '#939393',
          800: '#626262',
          900: '#313131'
        },
        'neon-cyan': '#00E0C6',
        'electric-blue': '#007BFF',
        'charcoal-black': '#111111',
        'soft-white': '#F5F5F5'
      },
      fontFamily: {
        'sans': ['Inter', 'Poppins', 'system-ui', 'sans-serif'],
        'heading': ['Poppins', 'Inter', 'system-ui', 'sans-serif']
      },
      backgroundImage: {
        'keyzaar-gradient': 'linear-gradient(135deg, #007BFF 0%, #00E0C6 100%)',
        'hero-gradient': 'linear-gradient(135deg, rgba(0, 123, 255, 0.9) 0%, rgba(0, 224, 198, 0.9) 100%)',
        'glass': 'rgba(255, 255, 255, 0.1)',
        'glass-dark': 'rgba(0, 0, 0, 0.1)'
      },
      boxShadow: {
        'glow': '0 0 20px rgba(0, 224, 198, 0.3)',
        'glow-blue': '0 0 20px rgba(0, 123, 255, 0.3)',
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        'soft': '0 2px 15px rgba(0, 0, 0, 0.08)'
      },
      backdropBlur: {
        'glass': '10px'
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite alternate',
        'float': 'float 3s ease-in-out infinite'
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
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        },
        glowPulse: {
          '0%': { boxShadow: '0 0 20px rgba(0, 224, 198, 0.3)' },
          '100%': { boxShadow: '0 0 30px rgba(0, 224, 198, 0.6)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        }
      }
    },
  },
  plugins: [],
}
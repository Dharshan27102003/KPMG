/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#2563EB',
          bg: '#F3F6FA',
          textPrimary: '#1F2937',
          textSecondary: '#6B7280',
          green: '#16A34A',
          yellow: '#F59E0B',
          red: '#DC2626',
          lightBlue: '#EDF5FF',
        }
      },
      fontFamily: {
        manrope: ['Manrope', 'sans-serif'],
      },
      spacing: {
        'micro': '4px',
        'tight': '8px',
        'default': '16px',
        'component': '24px',
        'section': '32px',
        'layout': '40px',
      },
      borderRadius: {
        'card': '8px',
      },
      transitionDuration: {
        '200': '200ms',
      },
      transitionTimingFunction: {
        'ease-out': 'ease',
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Light mode colors
        light: {
          primary: '#FFFFFF',
          text: '#1A1A1A',
          card: '#E0E0E0',
          accent: '#6A6A6A',
        },
        // Dark mode colors
        dark: {
          primary: '#0E0E0E',
          text: '#FFFFFF',
          card: '#2A2A2A',
          accent: '#707070',
        }
      },
      backgroundImage: {
        // Light mode gradients
        'gradient-light-primary': 'linear-gradient(135deg, #FFFFFF 0%, #F5F5F5 50%, #FFFFFF 100%)',
        'gradient-light-secondary': 'linear-gradient(135deg, #E0E0E0 0%, #F0F0F0 50%, #E0E0E0 100%)',
        'gradient-light-accent': 'linear-gradient(135deg, #6A6A6A 0%, #8A8A8A 50%, #6A6A6A 100%)',
        'gradient-light-text': 'linear-gradient(135deg, #1A1A1A 0%, #2A2A2A 50%, #1A1A1A 100%)',
        
        // Dark mode gradients
        'gradient-dark-primary': 'linear-gradient(135deg, #0E0E0E 0%, #1A1A1A 50%, #0E0E0E 100%)',
        'gradient-dark-secondary': 'linear-gradient(135deg, #2A2A2A 0%, #3A3A3A 50%, #2A2A2A 100%)',
        'gradient-dark-accent': 'linear-gradient(135deg, #707070 0%, #8A8A8A 50%, #707070 100%)',
        'gradient-dark-text': 'linear-gradient(135deg, #FFFFFF 0%, #E0E0E0 50%, #FFFFFF 100%)',
      }
    },
  },
  plugins: [],
}

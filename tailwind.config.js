const plugin = require('tailwindcss/plugin');

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
    },
  },
  plugins: [
    plugin(({ addBase }) => {
      addBase({
        ':root': {
          '--background': '0 0% 100%',
          '--foreground': '222.2 47.4% 11.2%',
          '--card': '0 0% 100%',
          '--card-foreground': '222.2 47.4% 11.2%',
          '--popover': '0 0% 100%',
          '--popover-foreground': '222.2 47.4% 11.2%',
          '--primary': '222.2 47.4% 11.2%',
          '--primary-foreground': '0 0% 100%',
          '--secondary': '220 14.3% 95.9%',
          '--secondary-foreground': '220.9 30% 18%',
          '--muted': '220 14.3% 95.9%',
          '--muted-foreground': '215.4 16.3% 46.9%',
          '--accent': '220 14.3% 95.9%',
          '--accent-foreground': '220.9 30% 18%',
          '--destructive': '0 84.2% 60%',
          '--destructive-foreground': '0 0% 100%',
          '--border': '214.3 31.8% 91.4%',
          '--input': '214.3 31.8% 91.4%',
          '--ring': '215 20.2% 65.1%',
          '--radius': '0.5rem',
        },
        '*[class~="dark"]': {
          '--background': '224 71.4% 4.1%',
          '--foreground': '213 31.8% 91.4%',
          '--card': '224 71.4% 4.1%',
          '--card-foreground': '213 31.8% 91.4%',
          '--popover': '224 71.4% 4.1%',
          '--popover-foreground': '213 31.8% 91.4%',
          '--primary': '217.2 91.2% 59.8%',
          '--primary-foreground': '0 0% 100%',
          '--secondary': '217.2 32.9% 17.5%',
          '--secondary-foreground': '213 31.8% 91.4%',
          '--muted': '217.2 32.9% 17.5%',
          '--muted-foreground': '215 28% 17%',
          '--accent': '217.2 32.9% 17.5%',
          '--accent-foreground': '213 31.8% 91.4%',
          '--destructive': '0 62.8% 30.6%',
          '--destructive-foreground': '0 0% 100%',
          '--border': '217.2 32.9% 17.5%',
          '--input': '217.2 32.9% 17.5%',
          '--ring': '224.6 44.9% 83.9%',
        },
      });
    }),
  ],
};
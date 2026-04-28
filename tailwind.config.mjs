/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        home: '#f6f6f6',
        background: 'oklch(0.97 0 0)',
        foreground: 'oklch(0.145 0 0)',
        card: 'oklch(0.985 0 0)',
        'card-foreground': 'oklch(0.145 0 0)',
        primary: 'oklch(0.205 0 0)',
        'primary-foreground': 'oklch(0.985 0 0)',
        secondary: 'oklch(0.95 0 0)',
        'secondary-foreground': 'oklch(0.205 0 0)',
        muted: 'oklch(0.95 0 0)',
        'muted-foreground': 'oklch(0.5 0 0)',
        accent: 'oklch(0.86 0.17 88)',
        'accent-foreground': 'oklch(0.145 0 0)',
        border: 'oklch(0.9 0 0)',
      },
      fontFamily: {
        mono: ['Geist Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        doto: ['Doto', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '0.75rem',
      },
    },
  },
  plugins: [],
};

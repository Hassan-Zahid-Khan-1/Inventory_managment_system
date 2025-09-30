/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}" // Angular templates & components
  ],
  theme: {
    extend: {
      colors: {
        primary: '#16a34a',
        'primary-foreground': '#ffffff',
        secondary: '#f1f5f9',
        'secondary-foreground': '#0f172a',
        accent: '#059669',
        'accent-foreground': '#ffffff',
        background: '#ffffff',
        foreground: '#0f172a',
        muted: '#f8fafc',
        'muted-foreground': '#64748b',
        border: '#e2e8f0',
        card: '#ffffff',
        'card-foreground': '#0f172a',
        sidebar: '#f8fafc',
        'sidebar-foreground': '#0f172a',
        'sidebar-primary': '#16a34a',
        'sidebar-primary-foreground': '#ffffff',
        'sidebar-accent': '#e2e8f0',
        'sidebar-accent-foreground': '#0f172a',
        'sidebar-border': '#e2e8f0'
      }
    }
  },
  plugins: [],
}

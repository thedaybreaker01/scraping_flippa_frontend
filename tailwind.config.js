/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        sidebar: '#050816',
        sidebarAccent: '#111827',
        primary: '#111827',
        primarySoft: '#1f2937',
        card: '#0f172a',
      },
      boxShadow: {
        soft: '0 10px 30px rgba(15,23,42,0.25)',
      },
    },
  },
  plugins: [],
}


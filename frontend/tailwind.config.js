/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4f8',
          100: '#d9e2ec',
          800: '#102a43',
          900: '#0f172a',
        },
        brand: {
          blue: '#2563eb',
          emerald: '#059669',
          indigo: '#4f46e5',
        }
      }
    },
  },
  plugins: [],
}

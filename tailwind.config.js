/** @type {import('tailwindcss').Config} */
const accionPreset = require('../local-app-router/accion-tailwind-preset');

module.exports = {
  presets: [accionPreset],
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      // App uses full Accion brand colors without overrides
    },
  },
  plugins: [],
}
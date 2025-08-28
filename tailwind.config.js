/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/common/presentation/**/*.{js,jsx,ts,tsx}",
    "./src/modules/presentation/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: { //TODO: Implementar colores
        primary: "#3D64F4",
      },
    },
  },
  plugins: [],
}
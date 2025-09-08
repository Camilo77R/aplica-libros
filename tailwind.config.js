/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.{html,js}", // Esta línea es crucial para que la extensión escanee tus archivos HTML y JS.
    // Si tus archivos están en otra carpeta, ajusta la ruta. Por ejemplo: "./src/**/*.{html,js}"
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
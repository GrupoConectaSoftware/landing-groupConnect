/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{astro,html,js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        /* Branding colors */
        'branding-primary': '#1e40af',    // azul-700: botones presionados / branding
        'branding-secondary': '#2563eb',  // azul-600: botones hover / branding
        'branding-accent': '#3b82f6',     // azul-500: botones principales / branding

        /* Background blues */
        'blue-primary': '#111c33',        // azul-700: fondo principal
        'blue-secondary': '#0f1a2f',      // azul-800: fondo secundario
        'blue-tertiary': '#0b1220',       // azul-900: fondo terciario
        'blue-quaternary': '#020617',     // azul-950: fondo noche profundo

        /* Accents / highlights */
        'accent-yellow': '#f5b400',       // amarillo-500: acentos / elementos destacados

        /* Grayscale */
        'gray-primary': '#1f2933',        // gris-700: gris medio / fondos y bordes
        'gray-secondary': '#374151',      // gris-600: gris claro / fondos secundarios
        'gray-tertiary': '#111827',       // gris-800: gris medio-profesional / fondos
        'gray-quaternary': '#0b0f1a',     // gris-900: gris oscuro elegante / fondos
        'gray-quinary': '#020617',        // gris-950: gris más oscuro / fondo principal

        /* Text colors */
        'text-primary': '#6b7280',        // texto-500: texto principal
        'text-secondary': '#9ca3af',      // texto-400: texto secundario
        'text-tertiary': '#d1d5db',       // texto-300: texto claro
        'text-quaternary': '#e5e7eb',     // texto-200: texto muy claro
        'text-quinary': '#f9fafb',        // texto-100: texto blanco puro

        /* Border colors */
        'border-primary': 'rgba(255,255,255,0.20)',  // borde-300: borde fuerte
        'border-secondary': 'rgba(255,255,255,0.45)',// borde-200: borde medio
        'border-tertiary': 'rgba(255, 255, 255, 0.20)', // borde-100: borde sutil
      },
      boxShadow: {
        'shadow-sm': '0 2px 8px rgba(0, 0, 0, 0.25)',   // sombra-sm: pequeña
        'shadow-md': '0 10px 30px rgba(0, 0, 0, 0.35)', // sombra-md: media
        'shadow-lg': '0 20px 60px rgba(0, 0, 0, 0.45)', // sombra-lg: grande
      },
      borderRadius: {
        'rounded-sm': '6px',   // redondeado-sm: pequeño
        'rounded-md': '12px',  // redondeado-md: medio
        'rounded-lg': '20px',  // redondeado-lg: grande
        'rounded-xl': '28px',  // redondeado-xl: extra grande
      },
      transitionDuration: {
        'fast': '150ms',   // transicion-rapida
        'base': '300ms',   // transicion-base
        'slow': '600ms',   // transicion-lenta
      },
      fontFamily: {
        'inter': ['Inter', 'system-ui', 'sans-serif'], // fuente principal
        'san': ['Inter Tight', 'IBM Plex Sans Condensed', 'Roboto Condensed', 'system-ui', 'sans-serif'], // fuente Titulo
      },
    },
  },
  plugins: [],
};

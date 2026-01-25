/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{astro,html,js,jsx,ts,tsx}",
  ],

  theme: {
    extend: {

      /* =================================================
         COLOR SYSTEM – GRUPO CONECTA (PLANO Y CLARO)
         ================================================= */

      colors: {

        /* =========================
           BACKGROUNDS – BLUE
           ========================= */
        "bg-blue-950": "#020617",
        "bg-blue-900": "#0b1220",
        "bg-blue-800": "#0f1a2f",
        "bg-blue-700": "#111c33",

        /* =========================
           BRAND – BLUE
           ========================= */
        "brand-blue-700": "#1e40af",
        "brand-blue-600": "#2563eb",
        "brand-blue-500": "#3b82f6",

        /* =========================
           ACCENT – YELLOW
           ========================= */
        "bg-yellow-500": "#f5b400",
        "text-yellow-500": "#f5b400",

        /* =========================
           GRAYSCALE – UI / TEXTO
           ========================= */
        "bg-gray-950": "#020617",
        "bg-gray-900": "#0b0f1a",
        "bg-gray-800": "#111827",
        "bg-gray-700": "#1f2933",
        "bg-gray-600": "#374151",

        "text-gray-100": "#f9fafb",
        "text-gray-200": "#e5e7eb",
        "text-gray-300": "#d1d5db",
        "text-gray-400": "#9ca3af",
        "text-gray-500": "#6b7280",

        "border-gray-100": "rgba(255,255,255,0.06)",
        "border-gray-200": "rgba(255,255,255,0.12)",
        "border-gray-300": "rgba(255,255,255,0.20)",
      },

      /* =========================
         TYPOGRAPHY
         ========================= */
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },

      /* =========================
         BORDER RADIUS
         ========================= */
      borderRadius: {
        "radius-sm": "6px",
        "radius-md": "12px",
        "radius-lg": "20px",
        "radius-xl": "28px",
      },

      /* =========================
         SHADOWS
         ========================= */
      boxShadow: {
        "shadow-sm": "0 2px 8px rgba(0,0,0,0.25)",
        "shadow-md": "0 10px 30px rgba(0,0,0,0.35)",
        "shadow-lg": "0 20px 60px rgba(0,0,0,0.45)",
      },

      /* =========================
         TRANSITIONS
         ========================= */
      transitionDuration: {
        fast: "150ms",
        base: "300ms",
        slow: "600ms",
      },

    },
  },

  plugins: [],
};

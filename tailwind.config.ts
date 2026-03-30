import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Paleta de colores propia de FOODTRACK.
      // Usar con: bg-brand-primary, text-brand-dark, etc.
      colors: {
        brand: {
          primary:  '#F97316', // naranja principal — acción, CTAs
          secondary:'#EA580C', // naranja oscuro — hover de botones
          dark:     '#1E293B', // slate-800 — textos y sidebar
          light:    '#FFF7ED', // fondo cálido — alternativa a bg-gray-100
          muted:    '#F1F5F9', // slate-100 — fondos neutros
        },
      },
    },
  },
  plugins: [],
};
export default config;

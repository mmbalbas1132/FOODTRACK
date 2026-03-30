import type { Config } from "tailwindcss";

const config: Config = {
  // El modo oscuro se activa añadiendo la clase 'dark' al elemento <html>.
  // next-themes gestiona este toggle automáticamente.
  darkMode: 'class',
  // Archivos donde Tailwind busca clases para incluir en el bundle final.
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Colores del sistema de diseño Shadcn/UI.
      // Usan variables CSS (--nombre) definidas en globals.css en formato HSL.
      // La sintaxis hsl(var(--x)) permite modificar la opacidad con Tailwind:
      //   bg-primary/50 → background: hsl(var(--primary) / 0.5)
      colors: {
        border:      "hsl(var(--border))",
        input:       "hsl(var(--input))",
        ring:        "hsl(var(--ring))",
        background:  "hsl(var(--background))",
        foreground:  "hsl(var(--foreground))",
        primary: {
          DEFAULT:    "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT:    "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT:    "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT:    "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT:    "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT:    "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT:    "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Paleta propia de FOODTRACK.
        // Usar con: bg-brand-primary, text-brand-dark, etc.
        brand: {
          primary:   "#F97316", // naranja principal — acción, CTAs
          secondary: "#EA580C", // naranja oscuro — hover de botones
          dark:      "#1E293B", // slate-800 — textos y sidebar
          light:     "#FFF7ED", // fondo cálido — alternativa a bg-gray-100
          muted:     "#F1F5F9", // slate-100 — fondos neutros
        },
      },
      // Radio de bordes basado en la variable --radius de Shadcn
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [],
};
export default config;
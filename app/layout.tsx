import type { Metadata } from "next";
// En Next.js 14 Geist se importa desde su paquete propio (npm install geist).
// A partir de Next.js 15 puede importarse directamente desde next/font/google.
import { GeistSans } from "geist/font/sans";
import "./globals.css";

export const metadata: Metadata = {
  title: "FOODTRACK - Sistema de Pedidos",
  description: "Sistema de pedidos para food trucks y restaurantes",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // lang="es" para accesibilidad y SEO correcto.
    // GeistSans.variable expone --font-sans que globals.css aplica con @apply font-sans.
    <html lang="es" className={GeistSans.variable}>
      <body>{children}</body>
    </html>
  );
}
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "next-themes";

// En Next.js 14 Geist se importa desde su paquete propio (npm install geist).
// GeistSans.variable expone --font-sans que globals.css aplica con @apply font-sans.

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
    // suppressHydrationWarning es necesario para next-themes: evita el error de
    // hidratación causado por que la clase 'dark' se añade en el cliente.
    <html lang="es" className={GeistSans.variable} suppressHydrationWarning>
      {/* ThemeProvider gestiona la clase dark/light en <html>.
          SessionProvider hace disponible useSession() en toda la app. */}
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <SessionProvider>
            {children}
          </SessionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

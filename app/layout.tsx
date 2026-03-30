import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import { SessionProvider } from "next-auth/react";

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
    <html lang="es" className={GeistSans.variable}>
      {/* SessionProvider hace disponible useSession() en toda la app.
          Es un Context Provider que sincroniza el estado de sesión de NextAuth
          entre todos los Client Components sin necesidad de prop drilling. */}
      <body>
        <SessionProvider>
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}

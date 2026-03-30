import NextAuth from 'next-auth'
import { authConfig } from './auth.config'

// El middleware corre en Edge Runtime antes de que Next.js procese la petición.
// Usa auth.config.ts (sin Prisma) para decidir si redirigir o permitir el acceso.
// La función auth() de NextAuth envuelve el callback authorized() de authConfig.
export const { auth: middleware } = NextAuth(authConfig)

export const config = {
    // Rutas que activan el middleware.
    // Excluye archivos estáticos (_next, imágenes, favicon) para no añadir latencia.
    matcher: [
        '/admin/:path*',
        '/order/:path*',
        '/cuenta/:path*',
    ],
}

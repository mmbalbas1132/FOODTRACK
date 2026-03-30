import type { NextAuthConfig } from 'next-auth'

// auth.config.ts es la configuración edge-safe de NextAuth.
// NO puede importar Prisma ni bcryptjs porque el middleware de Next.js
// corre en Edge Runtime (V8 aislado, sin acceso a Node.js APIs).
// Solo define el comportamiento de redirección y protección de rutas.
export const authConfig = {
    pages: {
        // Redirige al login personalizado en lugar del de NextAuth por defecto
        signIn: '/login',
    },
    callbacks: {
        // authorized() se ejecuta en cada petición protegida por el middleware.
        // Decide si el usuario puede acceder a la ruta actual.
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user
            const role = auth?.user?.role as string | undefined
            const path = nextUrl.pathname

            // Panel admin: solo accesible para usuarios con rol ADMIN
            if (path.startsWith('/admin')) {
                return role === 'ADMIN'
            }

            // Cuenta del cliente: requiere estar autenticado
            // El menú de pedidos (/order) es público — no requiere login
            if (path.startsWith('/cuenta')) {
                return isLoggedIn
            }

            // Landing, login, registro: siempre accesibles
            return true
        },
        // jwt() inyecta el rol del usuario en el token para poder leerlo
        // en authorized() sin consultar la BD en cada petición
        jwt({ token, user }) {
            if (user) token.role = user.role
            return token
        },
        // session() expone el rol en el objeto session que usan los componentes
        session({ session, token }) {
            if (session.user && token.role) {
                session.user.role = token.role as string
            }
            return session
        },
    },
    providers: [], // los providers reales van en auth.ts (no edge-safe)
} satisfies NextAuthConfig

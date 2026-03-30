import type { DefaultSession } from 'next-auth'

// Extiende los tipos de NextAuth para incluir el campo `role` en la sesión.
// Sin esto, TypeScript no reconocería session.user.role como válido.
declare module 'next-auth' {
    interface Session {
        user: {
            role: string
        } & DefaultSession['user']
    }
    // También extender User para que authorize() pueda retornar role
    interface User {
        role?: string
    }
}

declare module 'next-auth/jwt' {
    interface JWT {
        role?: string
    }
}

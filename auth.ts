import NextAuth from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'
import { prisma } from '@/src/lib/prisma'
import { authConfig } from './auth.config'
import { z } from 'zod'

// Esquema de validación de las credenciales de entrada.
// Zod verifica el formato antes de consultar la BD.
const LoginSchema = z.object({
    email: z.string().email('Email inválido'),
    password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
})

export const { handlers, signIn, signOut, auth } = NextAuth({
    ...authConfig,
    providers: [
        Credentials({
            // authorize() es el corazón de la autenticación con credenciales.
            // Recibe email y password, y debe retornar el usuario o null.
            async authorize(credentials) {
                // 1. Validar formato de entrada con Zod
                const parsed = LoginSchema.safeParse(credentials)
                if (!parsed.success) return null

                const { email, password } = parsed.data

                // 2. Buscar usuario en la BD por email
                const user = await prisma.user.findUnique({
                    where: { email }
                })
                if (!user) return null

                // 3. Comparar contraseña con el hash almacenado
                // bcrypt.compare es seguro contra timing attacks
                const passwordMatch = await bcrypt.compare(password, user.password)
                if (!passwordMatch) return null

                // 4. Retornar el usuario (sin la contraseña) para incluirlo en el token
                return {
                    id: String(user.id),
                    name: user.name,
                    email: user.email,
                    role: user.role,
                }
            }
        })
    ],
})

"use server"
import { signIn } from '@/auth'
import { prisma } from '@/src/lib/prisma'
import { RegisterSchema } from '@/src/schema'
import bcrypt from 'bcryptjs'
import { AuthError } from 'next-auth'

// loginAction: Server Action que delega en NextAuth.
// signIn() redirige automáticamente si tiene éxito, o lanza AuthError si falla.
export async function loginAction(formData: FormData) {
    try {
        await signIn('credentials', {
            email: formData.get('email'),
            password: formData.get('password'),
            // redirectTo: NextAuth redirige aquí tras login exitoso.
            // El middleware llevará al usuario a su destino original.
            redirectTo: '/order/cafe',
        })
    } catch (error) {
        // AuthError es la clase base de errores de NextAuth.
        // Los relanzamos para que la página de login los muestre.
        if (error instanceof AuthError) {
            return { error: 'Email o contraseña incorrectos' }
        }
        // Si no es AuthError, probablemente es la redirección (que lanza internamente).
        // En ese caso, hay que dejar que se propague.
        throw error
    }
}

// registerAction: crea un nuevo usuario CUSTOMER en la BD.
// Valida los datos con Zod, hashea la contraseña y redirige al login.
export async function registerAction(formData: FormData) {
    const data = {
        name:            formData.get('name'),
        email:           formData.get('email'),
        password:        formData.get('password'),
        confirmPassword: formData.get('confirmPassword'),
    }

    // Validación con Zod — retorna errores de campo o null si pasa
    const result = RegisterSchema.safeParse(data)
    if (!result.success) {
        return {
            errors: result.error.flatten().fieldErrors
        }
    }

    // Verificar que el email no esté ya registrado
    const existing = await prisma.user.findUnique({
        where: { email: result.data.email }
    })
    if (existing) {
        return { errors: { email: ['Este email ya está registrado'] } }
    }

    // Hashear la contraseña antes de guardar — nunca guardar texto plano
    const hashedPassword = await bcrypt.hash(result.data.password, 12)

    await prisma.user.create({
        data: {
            name:     result.data.name,
            email:    result.data.email,
            password: hashedPassword,
            role:     'CUSTOMER',
        }
    })

    // Después del registro, redirigir al login para que el usuario inicie sesión
    return { success: true }
}

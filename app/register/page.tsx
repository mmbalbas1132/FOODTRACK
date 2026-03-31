"use client"
// Register page — Client Component para gestionar estado y errores por campo.
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { registerAction } from '@/actions/auth-actions'
import Navbar from '@/components/navigation/Navbar'

// Tipo de los errores devueltos por registerAction (mapeados por campo de Zod)
type FieldErrors = Record<string, string[] | undefined>

export default function RegisterPage() {
    const [errors, setErrors] = useState<FieldErrors>({})
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    const handleSubmit = async (formData: FormData) => {
        setErrors({})
        setLoading(true)
        try {
            const result = await registerAction(formData)

            if (result?.errors) {
                // Zod flatten().fieldErrors devuelve { campo: ['mensaje'] }
                setErrors(result.errors as FieldErrors)
                return
            }

            if (result?.success) {
                // Registro exitoso — llevamos al usuario al login
                router.push('/login?registered=true')
            }
        } finally {
            setLoading(false)
        }
    }

    // Helper para mostrar el primer error de un campo
    const fieldError = (field: string) => errors[field]?.[0]

    return (
        <div className="min-h-screen bg-brand-light dark:bg-slate-900 flex flex-col pt-16">
            <Navbar />

            <div className="flex-1 flex items-center justify-center px-4 py-12">
                <div className="w-full max-w-md">
                    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8">

                        <div className="text-center mb-8">
                            <span className="text-5xl">🍔</span>
                            <h1 className="text-3xl font-black text-brand-dark dark:text-white mt-3">
                                Crea tu cuenta
                            </h1>
                            <p className="text-gray-500 dark:text-gray-400 mt-1">Únete a FOODTRACK y pide tu comida favorita</p>
                        </div>

                        <form action={handleSubmit} className="space-y-5">

                            {/* Campo Nombre */}
                            <div>
                                <label htmlFor="name" className="block text-base font-semibold text-gray-700 dark:text-gray-200 mb-1">
                                    Nombre completo
                                </label>
                                <input
                                    id="name" name="name" type="text" required
                                    placeholder="Juan García"
                                    className={`w-full px-4 py-3 border rounded-lg bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-primary transition
                                        ${fieldError('name') ? 'border-red-400 dark:border-red-500' : 'border-gray-400 dark:border-slate-600'}`}
                                />
                                {fieldError('name') && (
                                    <p className="text-red-500 text-xs mt-1">{fieldError('name')}</p>
                                )}
                            </div>

                            {/* Campo Email */}
                            <div>
                                <label htmlFor="email" className="block text-base font-semibold text-gray-700 dark:text-gray-200 mb-1">
                                    Email
                                </label>
                                <input
                                    id="email" name="email" type="email" required
                                    placeholder="tu@email.com"
                                    className={`w-full px-4 py-3 border rounded-lg bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-primary transition
                                        ${fieldError('email') ? 'border-red-400 dark:border-red-500' : 'border-gray-400 dark:border-slate-600'}`}
                                />
                                {fieldError('email') && (
                                    <p className="text-red-500 text-xs mt-1">{fieldError('email')}</p>
                                )}
                            </div>

                            {/* Campo Contraseña */}
                            <div>
                                <label htmlFor="password" className="block text-base font-semibold text-gray-700 dark:text-gray-200 mb-1">
                                    Contraseña
                                </label>
                                <input
                                    id="password" name="password" type="password" required
                                    placeholder="Mínimo 6 caracteres"
                                    className={`w-full px-4 py-3 border rounded-lg bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-primary transition
                                        ${fieldError('password') ? 'border-red-400 dark:border-red-500' : 'border-gray-400 dark:border-slate-600'}`}
                                />
                                {fieldError('password') && (
                                    <p className="text-red-500 text-xs mt-1">{fieldError('password')}</p>
                                )}
                            </div>

                            {/* Confirmar contraseña */}
                            <div>
                                <label htmlFor="confirmPassword" className="block text-base font-semibold text-gray-700 dark:text-gray-200 mb-1">
                                    Confirmar contraseña
                                </label>
                                <input
                                    id="confirmPassword" name="confirmPassword" type="password" required
                                    placeholder="Repite la contraseña"
                                    className={`w-full px-4 py-3 border rounded-lg bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-primary transition
                                        ${fieldError('confirmPassword') ? 'border-red-400 dark:border-red-500' : 'border-gray-400 dark:border-slate-600'}`}
                                />
                                {fieldError('confirmPassword') && (
                                    <p className="text-red-500 text-xs mt-1">{fieldError('confirmPassword')}</p>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-brand-primary hover:bg-brand-secondary disabled:opacity-60 text-white font-bold py-3 rounded-lg transition-colors text-lg"
                            >
                                {loading ? 'Creando cuenta...' : 'Crear cuenta'}
                            </button>
                        </form>

                        <p className="text-center text-gray-500 dark:text-gray-400 text-sm mt-6">
                            ¿Ya tienes cuenta?{' '}
                            <Link
                                href="/login"
                                className="text-brand-primary hover:text-brand-secondary font-medium"
                            >
                                Inicia sesión
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

"use client"
// Login page — Client Component porque gestiona estado del formulario
// y muestra errores sin recargar la página.
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { loginAction } from '@/actions/auth-actions'
import Navbar from '@/components/navigation/Navbar'

export default function LoginPage() {
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    const handleSubmit = async (formData: FormData) => {
        setError(null)
        setLoading(true)
        try {
            const result = await loginAction(formData)
            // Si loginAction retorna un error (credenciales inválidas), lo mostramos
            if (result?.error) {
                setError(result.error)
            }
            // Si no hay error, NextAuth maneja la redirección automáticamente
        } catch {
            // loginAction puede lanzar la redirección internamente (comportamiento de Next.js)
            // En ese caso simplemente dejamos que pase
            router.refresh()
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-brand-light dark:bg-slate-900 flex flex-col pt-16">
            <Navbar />

            <div className="flex-1 flex items-center justify-center px-4 py-12">
                <div className="w-full max-w-md">
                    {/* Card del formulario */}
                    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8">

                        {/* Cabecera */}
                        <div className="text-center mb-8">
                            <span className="text-5xl">🍔</span>
                            <h1 className="text-2xl font-black text-brand-dark dark:text-white mt-3">
                                Bienvenido de nuevo
                            </h1>
                            <p className="text-gray-500 dark:text-gray-400 mt-1">Inicia sesión en tu cuenta</p>
                        </div>

                        {/* Mensaje de error */}
                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 text-sm">
                                {error}
                            </div>
                        )}

                        <form action={handleSubmit} className="space-y-5">
                            <div>
                                <label
                                    htmlFor="email"
                                    className="block text-base font-semibold text-gray-700 dark:text-gray-200 mb-1"
                                >
                                    Email
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    required
                                    autoComplete="email"
                                    placeholder="tu@email.com"
                                    className="w-full px-4 py-3 border-2 border-gray-400 dark:border-slate-600 rounded-lg bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="password"
                                    className="block text-base font-semibold text-gray-700 dark:text-gray-200 mb-1"
                                >
                                    Contraseña
                                </label>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    required
                                    autoComplete="current-password"
                                    placeholder="••••••••"
                                    className="w-full px-4 py-3 border-2 border-gray-400 dark:border-slate-600 rounded-lg bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-brand-primary hover:bg-brand-secondary disabled:opacity-60 text-white font-bold py-3 rounded-lg transition-colors text-lg"
                            >
                                {loading ? 'Iniciando sesión...' : 'Iniciar sesión'}
                            </button>
                        </form>

                        <p className="text-center text-gray-500 dark:text-gray-400 text-sm mt-6">
                            ¿No tienes cuenta?{' '}
                            <Link
                                href="/register"
                                className="text-brand-primary hover:text-brand-secondary font-medium"
                            >
                                Regístrate aquí
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

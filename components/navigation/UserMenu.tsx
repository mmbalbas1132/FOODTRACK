"use client"
// Client Component: usa useSession() que requiere contexto del navegador.
// Muestra opciones distintas según el estado de autenticación del usuario.
import Link from 'next/link'
import { signOut, useSession } from 'next-auth/react'

export default function UserMenu() {
    // useSession() retorna { data: session, status: 'loading' | 'authenticated' | 'unauthenticated' }
    const { data: session, status } = useSession()

    // Mientras carga la sesión, mostramos un placeholder para evitar saltos en el layout
    if (status === 'loading') {
        return <div className="w-24 h-8 bg-white/10 rounded animate-pulse" />
    }

    // Usuario autenticado: muestra nombre + opciones de cuenta
    if (session?.user) {
        return (
            <div className="flex items-center gap-3">
                <span className="text-sm text-gray-300 hidden md:block">
                    Hola, <span className="font-semibold text-white">{session.user.name}</span>
                </span>

                {/* Historial de pedidos — solo para clientes */}
                {session.user.role === 'CUSTOMER' && (
                    <Link
                        href="/cuenta/pedidos"
                        className="text-sm text-gray-300 hover:text-white transition-colors"
                    >
                        Mis Pedidos
                    </Link>
                )}

                {/* Panel admin — solo para administradores */}
                {session.user.role === 'ADMIN' && (
                    <Link
                        href="/admin/orders"
                        className="text-sm text-gray-300 hover:text-white transition-colors"
                    >
                        Panel Admin
                    </Link>
                )}

                {/* signOut() llama al endpoint /api/auth/signout de NextAuth
                    y limpia la cookie de sesión del navegador */}
                <button
                    onClick={() => signOut({ callbackUrl: '/' })}
                    className="bg-white/10 hover:bg-white/20 text-white text-sm px-3 py-1.5 rounded-md transition-colors"
                >
                    Salir
                </button>
            </div>
        )
    }

    // Usuario no autenticado: muestra botones de login y registro
    return (
        <div className="flex items-center gap-2">
            <Link
                href="/login"
                className="text-sm text-gray-300 hover:text-white transition-colors px-3 py-1.5"
            >
                Iniciar sesión
            </Link>
            <Link
                href="/register"
                className="bg-brand-primary hover:bg-brand-secondary text-white text-sm px-4 py-1.5 rounded-md font-medium transition-colors"
            >
                Registrarse
            </Link>
        </div>
    )
}

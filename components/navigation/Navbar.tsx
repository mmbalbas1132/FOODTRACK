// Server Component: puede hacer fetch directo a BD sin useEffect.
// Obtiene las categorías y las pasa a NavbarCategories (client component).
// El layout de sesión viene del SessionProvider configurado en el root layout.
import Link from 'next/link'
import { prisma } from '@/src/lib/prisma'
import NavbarCategories from './NavbarCategories'
import UserMenu from './UserMenu'

// showCategories permite usar el mismo Navbar en la landing (sin tabs)
// y en las páginas de pedido (con tabs de categorías)
type NavbarProps = {
    showCategories?: boolean
}

export default async function Navbar({ showCategories = false }: NavbarProps) {
    // Fetch de categorías solo si las necesitamos (optimización)
    const categories = showCategories
        ? await prisma.category.findMany({ orderBy: { id: 'asc' } })
        : []

    return (
        // bg-brand-dark = #1E293B (slate-800) — color corporativo FOODTRACK
        <header className="bg-brand-dark sticky top-0 z-50 shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">

                    {/* Logo — siempre visible */}
                    <Link
                        href="/"
                        className="flex items-center gap-2 text-white font-black text-xl"
                    >
                        <span className="text-brand-primary text-2xl">🍔</span>
                        <span>FOODTRACK</span>
                    </Link>

                    {/* Tabs de categorías — solo en páginas de pedido */}
                    {showCategories && (
                        <div className="flex-1 flex justify-center px-8">
                            <NavbarCategories categories={categories} />
                        </div>
                    )}

                    {/* Menú de usuario (login/logout/nombre) — client component */}
                    <UserMenu />
                </div>
            </div>
        </header>
    )
}

// Server Component: puede hacer fetch directo a BD sin useEffect.
// Obtiene las categorías y las pasa a NavbarCategories (client component).
// El layout de sesión viene del SessionProvider configurado en el root layout.
import Link from 'next/link'
import { prisma } from '@/src/lib/prisma'
import NavbarCategories from './NavbarCategories'
import UserMenu from './UserMenu'
import MobileMenu from './MobileMenu'
import ThemeToggle from './ThemeToggle'

// showCategories permite usar el mismo Navbar en la landing (sin tabs)
// y en las páginas de pedido (con tabs de categorías)
type NavbarProps = {
    showCategories?: boolean
}

export default async function Navbar({ showCategories = false }: NavbarProps) {
    // Fetch de categorías solo si las necesitamos (optimización)
    const categories = showCategories
        ? await prisma.category.findMany({
              orderBy: { id: 'asc' },
              distinct: ['slug'],   // defensa contra seeds duplicados
          })
        : []

    return (
        // bg-brand-dark = #1E293B (slate-800) — color corporativo FOODTRACK
        <header className="bg-brand-dark fixed top-0 z-50 w-full shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Grid de 3 columnas: logo | categorías centradas | menú usuario.
                    Con grid-cols-[auto_1fr_auto] el centro siempre queda alineado
                    al eje de la página, independientemente de las anchuras laterales. */}
                <div className="grid grid-cols-[auto_1fr_auto] items-center h-16 gap-4">

                    {/* Col 1: Logo + botón hamburguesa en móvil */}
                    <div className="flex items-center gap-2 shrink-0">
                        {/* Menú hamburguesa: solo visible en pantallas < md */}
                        {showCategories && (
                            <div className="md:hidden">
                                <MobileMenu categories={categories} />
                            </div>
                        )}
                        <Link
                            href="/"
                            className="flex items-center gap-2 text-white font-black text-xl"
                        >
                            <span className="text-brand-primary text-2xl">🍔</span>
                            <span>FOODTRACK</span>
                        </Link>
                    </div>

                    {/* Col 2: Tabs de categorías — ocultas en móvil, visibles en md+ */}
                    <div className="flex justify-center min-w-0">
                        {showCategories && (
                            <div className="hidden md:block">
                                <NavbarCategories categories={categories} />
                            </div>
                        )}
                    </div>

                    {/* Col 3: Menú de usuario + toggle de tema */}
                    <div className="flex items-center gap-1">
                        <ThemeToggle />
                        <UserMenu />
                    </div>
                </div>
            </div>
        </header>
    )
}

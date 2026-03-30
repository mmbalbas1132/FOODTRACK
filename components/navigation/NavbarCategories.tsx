"use client"
// Client Component porque necesita useParams() para detectar la categoría activa.
// Los Server Components no tienen acceso a los parámetros de la URL en tiempo de ejecución.
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { Category } from '@prisma/client'

type NavbarCategoriesProps = {
    categories: Category[]
}

export default function NavbarCategories({ categories }: NavbarCategoriesProps) {
    // useParams() devuelve los segmentos dinámicos de la URL actual.
    // En /order/cafe → params.category === 'cafe'
    const params = useParams<{ category: string }>()

    return (
        <nav className="flex items-center gap-1">
            {categories.map(category => (
                <Link
                    key={category.id}
                    href={`/order/${category.slug}`}
                    className={`
                        px-4 py-2 rounded-md text-sm font-medium transition-colors
                        ${category.slug === params.category
                            // Tab activo: fondo naranja FOODTRACK
                            ? 'bg-brand-primary text-white'
                            // Tab inactivo: texto claro con hover naranja suave
                            : 'text-gray-300 hover:bg-brand-primary/20 hover:text-white'
                        }
                    `}
                >
                    {category.name}
                </Link>
            ))}
        </nav>
    )
}

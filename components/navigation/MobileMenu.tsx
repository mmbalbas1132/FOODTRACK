"use client"
import { useState } from 'react'
import { Menu } from 'lucide-react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { Category } from '@prisma/client'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'

type MobileMenuProps = {
    categories: Category[]
}

export default function MobileMenu({ categories }: MobileMenuProps) {
    const params = useParams<{ category?: string }>()
    const [open, setOpen] = useState(false)

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <button
                    aria-label="Abrir menú de categorías"
                    className="text-white p-2 rounded-md hover:bg-white/10 transition-colors"
                >
                    <Menu size={22} />
                </button>
            </SheetTrigger>

            <SheetContent side="left" className="bg-brand-dark border-white/10 w-64 p-0">
                <SheetHeader className="px-5 pt-6 pb-4 border-b border-white/10">
                    <SheetTitle className="text-white font-black text-xl flex items-center gap-2">
                        <span className="text-brand-primary text-2xl">🍔</span>
                        FOODTRACK
                    </SheetTitle>
                </SheetHeader>

                <nav className="mt-2 flex flex-col gap-1 px-3">
                    {categories.map(category => (
                        <Link
                            key={category.id}
                            href={`/order/${category.slug}`}
                            onClick={() => setOpen(false)}
                            className={`
                                px-4 py-3 rounded-md text-sm font-medium transition-colors
                                ${category.slug === params?.category
                                    ? 'bg-brand-primary text-white'
                                    : 'text-gray-300 hover:bg-brand-primary/20 hover:text-white'
                                }
                            `}
                        >
                            {category.name}
                        </Link>
                    ))}
                </nav>
            </SheetContent>
        </Sheet>
    )
}

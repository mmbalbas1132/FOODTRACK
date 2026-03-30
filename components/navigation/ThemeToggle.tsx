'use client'
// Botón de alternancia de tema claro/oscuro.
// Usa next-themes (useTheme) para leer y cambiar el tema activo.
// Muestra Sun cuando el tema es oscuro (para cambiar a claro) y
// Moon cuando el tema es claro (para cambiar a oscuro).
import { useTheme } from 'next-themes'
import { Sun, Moon } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function ThemeToggle() {
    const { theme, setTheme } = useTheme()
    // Evitar hidratación errónea: no renderizar hasta que el cliente sepa el tema actual.
    const [mounted, setMounted] = useState(false)
    useEffect(() => setMounted(true), [])

    if (!mounted) return null

    const isDark = theme === 'dark'

    return (
        <button
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            className="p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            title={isDark ? 'Modo claro' : 'Modo oscuro'}
        >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
    )
}

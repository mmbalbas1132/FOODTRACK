// Layout de las páginas de cuenta del cliente (/cuenta/*).
// Incluye Navbar sin tabs de categorías ni OrderSummary.
import Navbar from "@/components/navigation/Navbar"

export default function CuentaLayout({
    children
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <div className="min-h-screen bg-brand-light flex flex-col pt-16">
            <Navbar />
            <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-10">
                {children}
            </main>
        </div>
    )
}

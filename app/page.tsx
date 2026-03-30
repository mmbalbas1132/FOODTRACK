// Landing page de FOODTRACK — estética inspirada en Just Eat.
// Hero con layout split diagonal: izquierda oscura + derecha naranja.
// Server Component: no necesita estado ni eventos del cliente.
import Link from 'next/link'
import Navbar from '@/components/navigation/Navbar'

export default function LandingPage() {
    return (
        <div className="min-h-screen flex flex-col pt-16">
            {/* Navbar sin tabs de categorías (showCategories=false por defecto) */}
            <Navbar />

            {/* ── HERO SPLIT ────────────────────────────────────────────────── */}
            <section className="flex flex-1 min-h-[calc(100vh-4rem)] overflow-hidden">

                {/* Lado izquierdo — fondo oscuro con titular y CTAs */}
                <div className="w-full md:w-1/2 bg-brand-dark flex items-center px-10 md:px-20 py-20">
                    <div className="max-w-lg">
                        <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-4">
                            Pide tu comida{' '}
                            <span className="text-brand-primary">favorita</span>
                        </h1>
                        <p className="text-gray-400 text-lg mb-10">
                            Selecciona tus platos, haz tu pedido y recógelo en caja.
                            Rápido, fácil y sin esperas.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link
                                href="/order/cafe"
                                className="bg-brand-primary hover:bg-brand-secondary text-white font-bold px-8 py-4 rounded-lg text-center transition-colors text-lg"
                            >
                                Ver Menú →
                            </Link>
                            <Link
                                href="/register"
                                className="border-2 border-white/30 hover:border-brand-primary text-white font-bold px-8 py-4 rounded-lg text-center transition-colors text-lg"
                            >
                                Crear cuenta
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Lado derecho — fondo naranja con imagen y branding.
                    clip-path crea el corte diagonal que entra desde la izquierda,
                    dando el efecto visual característico de Just Eat. */}
                <div
                    className="hidden md:flex w-1/2 bg-brand-primary items-center justify-center relative"
                    style={{ clipPath: 'polygon(8% 0%, 100% 0%, 100% 100%, 0% 100%)' }}
                >
                    <div className="text-center text-white px-10">
                        {/* Emoji grande como placeholder — reemplazable por <Image> de Next.js */}
                        <div className="text-[140px] mb-4 drop-shadow-2xl select-none">
                            🍔
                        </div>
                        <p className="font-black text-3xl tracking-wider drop-shadow">
                            FOODTRACK
                        </p>
                        <p className="text-white/80 mt-2 text-lg">
                            Tu comida, a tiempo
                        </p>
                    </div>
                </div>
            </section>

            {/* ── SECCIÓN INFERIOR — Cómo funciona ─────────────────────────── */}
            <section className="bg-white py-20 px-6">
                <h2 className="text-center text-3xl font-black text-brand-dark mb-12">
                    Así de sencillo
                </h2>
                <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { icon: '🔍', title: 'Elige tu comida', desc: 'Explora el menú por categorías y agrega los platos que quieras a tu carrito.' },
                        { icon: '🛒', title: 'Realiza tu pedido', desc: 'Revisa tu selección, confirma el pedido y realiza el pago de forma segura.' },
                        { icon: '🏪', title: 'Recoge en caja', desc: 'Cuando tu pedido esté listo te avisamos. Solo pásate a recogerlo.' },
                    ].map((step) => (
                        <div key={step.title} className="text-center p-8 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
                            <div className="text-5xl mb-4">{step.icon}</div>
                            <h3 className="font-bold text-xl text-brand-dark mb-2">{step.title}</h3>
                            <p className="text-gray-500">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── FOOTER ───────────────────────────────────────────────────── */}
            <footer className="bg-brand-dark text-gray-400 text-center py-6 text-sm">
                © {new Date().getFullYear()} FOODTRACK — Sistema de Pedidos
            </footer>
        </div>
    )
}

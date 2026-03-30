// Layout de las páginas de pedido (/order/[category]).
// Cambio respecto al diseño anterior:
//   - Eliminado: <OrderSidebar /> (sidebar izquierdo con categorías)
//   - Añadido: <Navbar showCategories /> (barra superior con tabs)
// Las categorías ahora se muestran como tabs en el navbar superior.
import Navbar from "@/components/navigation/Navbar";
import OrderSummary from "@/components/order/OrderSummary";
import ToastNotification from "@/components/ui/ToastNotification";

export default function OrderLayout({
    children
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <>
            {/* Navbar con tabs de categorías — showCategories=true activa el fetch en BD */}
            <Navbar showCategories />

            {/* Contenido principal + panel de resumen del pedido.
                En móvil se apila verticalmente; en md+ se muestra en fila. */}
            <div className="flex flex-col md:flex-row min-h-[calc(100vh-4rem)] mt-16">
                <main className="flex-1 overflow-y-auto p-5 bg-brand-light dark:bg-slate-900">
                    {children}
                </main>

                {/* OrderSummary: panel lateral derecho con el carrito del cliente */}
                <OrderSummary />
            </div>

            <ToastNotification />
        </>
    )
}

// Página de historial de pedidos del cliente autenticado.
// Server Component: lee la sesión en el servidor y consulta la BD.
import { auth } from '@/auth'
import { prisma } from '@/src/lib/prisma'
import { redirect } from 'next/navigation'
import { formatCurrency } from '@/src/utils'

// Obtiene los pedidos del usuario con sus productos incluidos
async function getUserOrders(userId: number) {
    return prisma.order.findMany({
        where: { userId },
        include: {
            // Incluimos los productos de cada pedido para mostrar el detalle
            orderProducts: {
                include: { product: true }
            }
        },
        orderBy: { date: 'desc' } // más recientes primero
    })
}

export default async function PedidosPage() {
    // auth() en Server Components lee la sesión directamente desde la cookie
    const session = await auth()

    // Si no hay sesión (no debería pasar por el middleware, pero por seguridad)
    if (!session?.user) redirect('/login')

    const userId = parseInt(session.user.id ?? '0')
    const orders = await getUserOrders(userId)

    return (
        <div>
            <h1 className="text-3xl font-black text-brand-dark mb-2">Mis Pedidos</h1>
            <p className="text-gray-500 mb-8">Historial de todos tus pedidos</p>

            {orders.length === 0 ? (
                <div className="text-center py-20">
                    <span className="text-6xl">🍽️</span>
                    <p className="text-gray-500 mt-4 text-lg">Aún no tienes pedidos</p>
                    <a
                        href="/order/cafe"
                        className="inline-block mt-6 bg-brand-primary hover:bg-brand-secondary text-white font-bold px-8 py-3 rounded-lg transition-colors"
                    >
                        Ver el menú
                    </a>
                </div>
            ) : (
                <div className="space-y-4">
                    {orders.map(order => (
                        <div
                            key={order.id}
                            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
                        >
                            {/* Cabecera del pedido */}
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <p className="font-bold text-brand-dark">
                                        Pedido #{order.id}
                                    </p>
                                    <p className="text-gray-400 text-sm">
                                        {order.date.toLocaleDateString('es-ES', {
                                            day: '2-digit', month: 'long', year: 'numeric',
                                            hour: '2-digit', minute: '2-digit'
                                        })}
                                    </p>
                                </div>

                                {/* Badge de estado */}
                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                    order.status
                                        ? 'bg-green-100 text-green-700'
                                        : 'bg-amber-100 text-amber-700'
                                }`}>
                                    {order.status ? '✅ Listo' : '⏳ En preparación'}
                                </span>
                            </div>

                            {/* Detalle de productos */}
                            <ul className="divide-y divide-gray-50 mb-4">
                                {order.orderProducts.map(item => (
                                    <li key={item.id} className="py-2 flex justify-between text-sm">
                                        <span className="text-gray-700">
                                            {item.quantity}× {item.product.name}
                                        </span>
                                        <span className="text-gray-500">
                                            {formatCurrency(item.product.price * item.quantity)}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            {/* Total */}
                            <div className="flex justify-end border-t pt-3">
                                <p className="font-bold text-brand-dark">
                                    Total: {formatCurrency(order.total)}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

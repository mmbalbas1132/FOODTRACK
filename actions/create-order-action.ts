"use server"
import { auth } from '@/auth'
import { prisma } from "@/src/lib/prisma"
import { OrderSchema } from "@/src/schema"

export async function createOrder(data: unknown) {
    // Leer la sesión del usuario autenticado.
    // auth() en Server Actions accede a la cookie de sesión directamente.
    const session = await auth()

    const result = OrderSchema.safeParse(data)
    if (!result.success) {
        return { errors: result.error.issues }
    }

    try {
        await prisma.order.create({
            data: {
                name:  result.data.name,
                total: result.data.total,
                // Vincular el pedido al usuario si está autenticado.
                // userId es opcional (nullable) para compatibilidad con pedidos legacy.
                userId: session?.user?.id ? parseInt(session.user.id) : undefined,
                orderProducts: {
                    create: result.data.order.map(product => ({
                        productId: product.id,
                        quantity:  product.quantity,
                    }))
                }
            }
        })
    } catch (error) {
        console.error('[createOrder]', error)
        return { errors: [{ message: 'Error al crear el pedido. Inténtalo de nuevo.' }] }
    }
}

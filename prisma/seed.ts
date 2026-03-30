import { categories } from "./data/categories";
import { products } from "./data/products";
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
    try {
        // Crea categorías y productos iniciales.
        // createMany ignora errores de duplicado — seguro re-ejecutar.
        await prisma.category.createMany({ data: categories })
        await prisma.product.createMany({ data: products })

        // Crea el usuario administrador por defecto.
        // upsert: si ya existe el email lo deja igual, si no lo crea.
        // La contraseña se hashea con bcrypt (factor 12 = seguro para producción).
        await prisma.user.upsert({
            where: { email: 'admin@foodtrack.com' },
            update: {},
            create: {
                name: 'Administrador',
                email: 'admin@foodtrack.com',
                password: await bcrypt.hash('Admin1234!', 12),
                role: 'ADMIN'
            }
        })

        console.log('✅ Seed completado: categorías, productos y admin creados')
    } catch (error) {
        console.log(error)
    }
}

main()
    .then(async () => { await prisma.$disconnect() })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })

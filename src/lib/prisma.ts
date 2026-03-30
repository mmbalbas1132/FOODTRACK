import { PrismaClient } from '@prisma/client'

// Singleton pattern para el cliente Prisma en Next.js.
// El problema: en desarrollo, Next.js recarga los módulos con Hot Reload,
// lo que crearía una nueva conexión a la BD en cada recarga.
// La solución: guardar la instancia en `global` (que persiste entre recargas)
// y reutilizarla si ya existe.
const globalForPrisma = global as unknown as { prisma: PrismaClient }

export const prisma =
    globalForPrisma.prisma ||
    new PrismaClient()
    // log: ['query'] eliminado — en producción expone información sensible
    // y degrada el rendimiento. Usar PRISMA_LOG_LEVEL en .env si se necesita.

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

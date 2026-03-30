# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Comandos principales

```bash
npm run dev          # Servidor de desarrollo en localhost:3000
npm run build        # Build de producción
npm run lint         # ESLint

# Prisma
npx prisma migrate dev --name <nombre>   # Crear y aplicar nueva migración
npx prisma generate                      # Regenerar cliente Prisma tras cambios al schema
npx prisma db seed                       # Poblar BD con datos iniciales (categorías y productos)
npx prisma studio                        # GUI para explorar la BD
```

No hay suite de tests configurada.

## Variables de entorno requeridas

```
DATABASE_URL            # MySQL local: mysql://root:<password>@localhost:3306/foodtrack
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
NEXT_PUBLIC_CLOUDINARY_API_KEY
CLOUDINARY_API_SECRET
```

Requiere **XAMPP con MySQL/MariaDB** corriendo en local (puerto 3306).

## Arquitectura

**Stack:** Next.js 14 (App Router) + Prisma + PostgreSQL + Zustand + Tailwind CSS + Zod

Este es un sistema de quiosco de pedidos de comida con dos flujos principales:
- **Cliente** (`/order/[category]`): selecciona productos y realiza pedidos
- **Admin** (`/admin/products`, `/admin/orders`): gestiona productos y visualiza pedidos

### Capas de la aplicación

| Capa | Ubicación | Responsabilidad |
|------|-----------|----------------|
| Páginas / Layouts | `app/` | Composición visual, fetch de datos (server components) |
| Componentes | `components/` | UI reutilizable, lógica de presentación |
| Server Actions | `actions/` | Mutaciones a la BD, revalidación de caché |
| API Routes | `app/**/api/route.ts` | Endpoints para polling con SWR |
| Store cliente | `src/store.ts` | Carrito de compra (Zustand) |
| Validación | `src/schema/index.ts` | Schemas Zod compartidos entre actions y API |
| Acceso a datos | `src/lib/prisma.ts` | Singleton del cliente Prisma |

### Flujo de datos — Pedido del cliente

1. **Layout** `/order/layout.tsx` carga `OrderSidebar` (categorías) y `OrderSummary` (carrito)
2. **Página** `/order/[category]/page.tsx` fetcha productos por slug de categoría con Prisma
3. El usuario agrega ítems al carrito mediante **Zustand store** (solo cliente)
4. **Server Action** `create-order-action.ts` valida con Zod, escribe en BD, limpia el store
5. La página `/orders/page.tsx` hace polling con **SWR** a `/orders/api/route.tsx` para mostrar el estado del pedido en tiempo real

### Flujo de datos — Admin

- Las páginas de admin son **server components** que leen directo desde Prisma
- Mutaciones de productos usan **Server Actions** (`create-product-action.ts`, `update-product-action.ts`)
- La gestión de órdenes hace polling con SWR a `/admin/orders/api/route.ts`
- `complete-order-action.ts` marca una orden como lista y llama a `revalidatePath`

### Imágenes

La función `getImagePath()` en `src/utils/index.ts` determina si sirve una imagen local (`/products/`) o desde Cloudinary. Usar siempre esta función al renderizar imágenes de productos.

### Patrones clave

- **Server Components con async/await** para fetch inicial de datos (no `useEffect`)
- **`"use client"`** solo en componentes con interactividad (formularios, estado, eventos)
- **Server Actions** para toda mutación — evitar fetch a API routes propias desde el cliente para escrituras
- **`force-dynamic`** en API routes que retornan datos en tiempo real
- El panel de admin **no tiene autenticación** implementada actualmente

## Modelos de datos (Prisma)

```
Category → Product (1:N)
Order ←→ Product via OrderProducts (N:M con quantity)
```

`Order.status: Boolean` — `false` = pendiente, `true` = lista
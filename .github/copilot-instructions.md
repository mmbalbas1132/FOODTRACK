# Instrucciones para Copilot — FOODTRACK

## Comandos

```bash
npm run dev          # Servidor de desarrollo en localhost:3000
npm run build        # Build de producción
npm run lint         # ESLint

npx prisma migrate dev --name <nombre>  # Crear y aplicar migración
npx prisma generate                     # Regenerar cliente Prisma tras cambios al schema
npx prisma db seed                      # Poblar BD con categorías y productos
npx prisma studio                       # GUI para explorar la BD
```

No hay suite de tests configurada.

## Variables de entorno requeridas

```
DATABASE_URL=mysql://root:<password>@localhost:3306/foodtrack
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
NEXT_PUBLIC_CLOUDINARY_API_KEY
CLOUDINARY_API_SECRET
AUTH_SECRET
```

Requiere **XAMPP** corriendo MySQL/MariaDB en el puerto 3306.

## Arquitectura

Sistema de quiosco de pedidos de comida con dos flujos diferenciados:
- **Cliente:** `/order/[category]` → selecciona productos → envía pedido → consulta `/orders` para ver el estado
- **Admin:** `/admin/products` (CRUD de productos) y `/admin/orders` (completar pedidos pendientes)

### Responsabilidades por capa

| Capa | Ubicación | Notas |
|---|---|---|
| Páginas/Layouts | `app/` | Server Components; acceden directamente a Prisma |
| Componentes | `components/` | `"use client"` solo cuando hay interactividad |
| Server Actions | `actions/` | Todas las mutaciones a BD van aquí; llamar `revalidatePath` tras escrituras |
| API routes | `app/**/api/route.ts` | Solo lectura; usadas exclusivamente para polling con SWR |
| Carrito | `src/store.ts` | Zustand; efímero (no persistido) |
| Validación | `src/schema/index.ts` | Zod; compartido entre actions y API routes |
| Cliente Prisma | `src/lib/prisma.ts` | Singleton |

### Patrón de tiempo real

Tanto `/orders` (cliente) como `/admin/orders` (admin) usan **polling con SWR** contra API routes locales — no WebSockets. Todas las API routes de polling deben exportar `export const dynamic = "force-dynamic"`.

### Autenticación (NextAuth v5 beta)

- **`auth.config.ts`** — Configuración edge-safe usada por el middleware (sin imports de Prisma/bcrypt)
- **`auth.ts`** — Configuración completa con Credentials provider + consulta a Prisma + bcrypt
- **`middleware.ts`** — Protege `/admin/*` (solo rol ADMIN) y `/cuenta/*` (cualquier usuario autenticado)
- El rol se inyecta en el JWT en el callback `jwt()` y se expone via el callback `session()`
- La página de inicio de sesión es `/login` (no la página por defecto de NextAuth)

### Puntos clave del modelo de datos

- `Order.status: Boolean` — `false` = pendiente, `true` = lista/completada
- `Order.userId` es **nullable** (pedidos legacy creados antes de implementar autenticación)
- `OrderProducts` es la tabla de unión M:N explícita entre `Order` y `Product`
- Las imágenes se almacenan como URL de Cloudinary o nombre de archivo simple; usar siempre `getImagePath()` de `src/utils/index.ts` para resolverlas

## Convenciones clave

### Obtención de datos
- Los Server Components consultan datos directamente con Prisma — sin `useEffect`, sin `fetch()` a APIs propias
- `"use client"` se añade solo cuando el componente necesita estado, eventos del DOM o APIs del navegador
- Las rutas bajo `app/**/api/` son exclusivamente para polling SWR desde el cliente (solo lectura)

### Mutaciones
- Todas las escrituras pasan por Server Actions en `actions/`
- Cada action valida la entrada con un schema Zod de `src/schema/index.ts` antes de tocar la BD
- Tras mutaciones que afectan páginas cacheadas, llamar `revalidatePath('/ruta/afectada')`

### Imágenes
Usar siempre `getImagePath(imagePath)` al renderizar imágenes de productos — gestiona la bifurcación local vs. Cloudinary:
```ts
// Local: antepone /products/ y añade .jpg
// Cloudinary: devuelve la URL tal cual
```

### Estilos
- Tailwind + shadcn/ui; los primitivos de componentes están en `components/ui/`
- Tokens de marca personalizados (definidos en `tailwind.config.ts`):
  - `brand-primary` (#F97316 naranja) — acciones primarias/CTAs
  - `brand-secondary` (#EA580C) — estados hover
  - `brand-dark` (#1E293B) — texto y sidebars
  - `brand-light` (#FFF7ED) — fondos de página
- `cn()` de `lib/utils.ts` para mezcla condicional de clases (clsx + tailwind-merge)

### Carrito (Zustand store)
El store en `src/store.ts` contiene el pedido en curso. Se limpia con `clearOrder()` tras una Server Action exitosa. Excluye intencionadamente `categoryId` de los objetos `OrderItem` almacenados — solo se guardan `id`, `name`, `price`, `quantity` y `subtotal`.

### Acceso admin
El panel de administración no tiene una capa de autenticación propia en la UI — el acceso se controla únicamente mediante el middleware de NextAuth que verifica el rol `ADMIN`.

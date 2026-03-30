// Ruta catch-all que maneja todas las peticiones de NextAuth:
// GET/POST /api/auth/signin, /api/auth/signout, /api/auth/session, etc.
// handlers viene de auth.ts donde está la configuración completa.
import { handlers } from '@/auth'
export const { GET, POST } = handlers

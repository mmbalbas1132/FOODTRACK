import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

// cn() combina clases de Tailwind de forma segura.
// clsx resuelve condiciones/arrays, twMerge elimina conflictos (ej: p-2 + p-4 → p-4).
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

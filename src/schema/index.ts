import { z } from 'zod'

export const OrderSchema = z.object({
    name: z.string()
            .min(1, 'Tu Nombre es Obligatorio'),
    total: z.number()
            .min(1, 'Hay errores en la orden'),
    order: z.array(z.object({
        id: z.number(),
        name: z.string(),
        price: z.number(),
        quantity: z.number(),
        subtotal: z.number()
    }))
})

export const OrderIdSchema = z.object({
    orderId: z.string()
                .transform((value) => parseInt(value))
                .refine( value => value > 0, {message: 'Hay errores'} )
})

export const SearchSchema = z.object({
    search: z.string()
                .trim()
                .min(1, {message: 'La búsqueda no puede ir vacia'})
})

// RegisterSchema valida el formulario de registro de nuevos clientes.
// .refine() en el nivel del objeto permite validaciones cruzadas entre campos
// (ej: que password y confirmPassword coincidan).
export const RegisterSchema = z.object({
    name: z.string()
        .trim()
        .min(2, 'El nombre debe tener al menos 2 caracteres')
        .max(80, 'El nombre no puede superar 80 caracteres'),
    email: z.string()
        .email('Introduce un email válido'),
    password: z.string()
        .min(6, 'La contraseña debe tener al menos 6 caracteres')
        .max(100),
    confirmPassword: z.string(),
}).refine(
    // Validación cruzada: los dos campos de contraseña deben coincidir
    (data) => data.password === data.confirmPassword,
    {
        message: 'Las contraseñas no coinciden',
        path: ['confirmPassword'], // el error se asocia al campo confirmPassword
    }
)

export const ProductSchema = z.object({
    name: z.string()
        .trim()
        .min(1, { message: 'El Nombre del Producto no puede ir vacio'}),
    price: z.string()
        .trim()
        .transform((value) => parseFloat(value)) 
        .refine((value) => value > 0, { message: 'Precio no válido' })
        .or(z.number().min(1, {message: 'La Categoría es Obligatoria' })),
    categoryId: z.string()
        .trim()
        .transform((value) => parseInt(value)) 
        .refine((value) => value > 0, { message: 'La Categoría es Obligatoria' })
        .or(z.number().min(1, {message: 'La Categoría es Obligatoria' })),
    image: z.string().min(1, {message: 'La Imagen es obligatoria'})
})
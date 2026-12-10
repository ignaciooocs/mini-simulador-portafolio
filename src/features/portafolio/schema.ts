// Validación con zod: la cantidad que escribe el usuario y el estado guardado en localStorage.
import { z } from 'zod'
import { DECIMALES_CANTIDAD } from './activos'

// Número con coma o punto decimal y hasta DECIMALES_CANTIDAD decimales. Ej: "2", "0,5", "1.25"
const FORMATO_CANTIDAD = new RegExp(`^\\d+([.,]\\d{1,${DECIMALES_CANTIDAD}})?$`)

/** Texto del input → número mayor que 0. Acepta coma (como se escribe en Chile) o punto. */
export const cantidadSchema = z
  .string()
  .trim()
  .min(1, 'Ingresa una cantidad.')
  .regex(FORMATO_CANTIDAD, `Ingresa un número con hasta ${DECIMALES_CANTIDAD} decimales (ej: 0,5).`)
  .transform((texto) => Number(texto.replace(',', '.')))
  .refine((cantidad) => cantidad > 0, 'La cantidad debe ser mayor que 0.')

/** Estado completo del simulador. Las claves de posiciones y precios son el ticker ("AAPL"…). */
export const portafolioSchema = z.object({
  saldo: z.number().min(0),
  posiciones: z.record(
    z.string(),
    // invertido = cuánto costó la posición; es la base para calcular la rentabilidad
    z.object({ cantidad: z.number().positive(), invertido: z.number().min(0) }),
  ),
  precios: z.record(z.string(), z.number().positive()),
})

export type Portafolio = z.infer<typeof portafolioSchema>

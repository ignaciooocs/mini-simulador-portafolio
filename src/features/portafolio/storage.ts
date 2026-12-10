// Guarda y lee el portafolio en localStorage para que se mantenga al recargar la página.
import { createPortafolioInicial } from './logic'
import { portafolioSchema, type Portafolio } from './schema'

// Clave versionada: si cambia la forma de los datos, se usa "v2" y se ignoran los datos viejos
const CLAVE = 'portafolio:v1'

/** Lee lo guardado. Si no hay nada o está corrupto, parte del estado inicial. */
export function loadPortafolio(): Portafolio {
  const inicial = createPortafolioInicial()
  try {
    const resultado = portafolioSchema.safeParse(JSON.parse(localStorage.getItem(CLAVE) ?? 'null'))
    if (!resultado.success) return inicial
    // Si se agregó un activo al catálogo, no tiene precio guardado: toma su precio inicial
    return { ...resultado.data, precios: { ...inicial.precios, ...resultado.data.precios } }
  } catch {
    return inicial // JSON.parse falla si el texto guardado no es JSON
  }
}

export function savePortafolio(portafolio: Portafolio) {
  localStorage.setItem(CLAVE, JSON.stringify(portafolio))
}

/** Borra lo guardado: al recargar, la app parte del estado inicial. */
export function clearPortafolio() {
  localStorage.removeItem(CLAVE)
}

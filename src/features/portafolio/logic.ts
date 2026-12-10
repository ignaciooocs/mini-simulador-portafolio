// Lógica del simulador: funciones PURAS, sin React ni localStorage.
// Cada una recibe el portafolio y devuelve uno NUEVO (no modifica el original). Se prueban en logic.test.ts.
import { ACTIVOS, DECIMALES_CANTIDAD, SALDO_INICIAL, VARIACION_MAXIMA } from './activos'
import type { Portafolio } from './schema'

/**
 * Margen para comparar decimales. En JavaScript 0,1 + 0,2 = 0,30000000000000004:
 * sin este margen, "vender todo" o "comprar con todo el saldo" podrían rechazarse por esa diferencia mínima.
 */
const TOLERANCIA = 1e-9

/** Saldo inicial, sin posiciones y con los precios del enunciado. */
export function createPortafolioInicial(): Portafolio {
  const precios: Record<string, number> = {}
  for (const activo of ACTIVOS) precios[activo.ticker] = activo.precioInicial
  return { saldo: SALDO_INICIAL, posiciones: {}, precios }
}

/**
 * Compra al precio actual: costo = cantidad × precio.
 * @throws Error si la cantidad no es positiva o el costo supera el saldo.
 */
export function buyActivo(portafolio: Portafolio, ticker: string, cantidad: number): Portafolio {
  if (cantidad <= 0) throw new Error('La cantidad debe ser mayor que 0.')

  const costo = cantidad * portafolio.precios[ticker]
  if (costo > portafolio.saldo + TOLERANCIA) throw new Error('Saldo insuficiente para esta compra.')

  const posicion = portafolio.posiciones[ticker] ?? { cantidad: 0, invertido: 0 }
  return {
    ...portafolio,
    saldo: Math.max(0, portafolio.saldo - costo), // Math.max: evita un saldo de −0,0000001 por decimales
    posiciones: {
      ...portafolio.posiciones,
      [ticker]: { cantidad: posicion.cantidad + cantidad, invertido: posicion.invertido + costo },
    },
  }
}

/**
 * Vende al precio actual. Si se vende todo, la posición desaparece.
 * Lo invertido baja en la misma proporción que la cantidad (si vendo la mitad, queda la mitad del costo).
 * @throws Error si la cantidad no es positiva o supera lo que se tiene.
 */
export function sellActivo(portafolio: Portafolio, ticker: string, cantidad: number): Portafolio {
  if (cantidad <= 0) throw new Error('La cantidad debe ser mayor que 0.')

  const posicion = portafolio.posiciones[ticker]
  if (!posicion || cantidad > posicion.cantidad + TOLERANCIA) {
    throw new Error('No puedes vender más de lo que tienes.')
  }

  const posiciones = { ...portafolio.posiciones }
  const restante = posicion.cantidad - cantidad
  if (restante <= TOLERANCIA) {
    delete posiciones[ticker]
  } else {
    posiciones[ticker] = {
      cantidad: restante,
      invertido: posicion.invertido * (restante / posicion.cantidad),
    }
  }

  return {
    ...portafolio,
    saldo: portafolio.saldo + cantidad * portafolio.precios[ticker],
    posiciones,
  }
}

/**
 * Cambia cada precio por separado entre −10 % y +10 % de su valor actual.
 * `random` se recibe como parámetro (por defecto Math.random) para poder probarla con un valor fijo.
 */
export function simulateMercado(portafolio: Portafolio, random = Math.random): Portafolio {
  const precios: Record<string, number> = {}
  for (const [ticker, precio] of Object.entries(portafolio.precios)) {
    // random() va de 0 a 1 → variacion va de −0,10 a +0,10
    const variacion = (random() * 2 - 1) * VARIACION_MAXIMA
    precios[ticker] = precio * (1 + variacion)
  }
  return { ...portafolio, precios }
}

/** Totales que muestra la pantalla. */
export type Resumen = {
  valorPosiciones: number
  valorTotal: number
  invertido: number
  ganancia: number
  rentabilidad: number
}

/**
 * Calcula los totales.
 * Rentabilidad % = (valor actual de las posiciones − invertido) / invertido × 100. Sin posiciones es 0 %.
 */
export function getResumen(portafolio: Portafolio): Resumen {
  let valorPosiciones = 0
  let invertido = 0
  for (const [ticker, posicion] of Object.entries(portafolio.posiciones)) {
    valorPosiciones += posicion.cantidad * portafolio.precios[ticker]
    invertido += posicion.invertido
  }

  const ganancia = valorPosiciones - invertido
  return {
    valorPosiciones,
    valorTotal: portafolio.saldo + valorPosiciones,
    invertido,
    ganancia,
    rentabilidad: invertido > 0 ? (ganancia / invertido) * 100 : 0,
  }
}

/** Máxima cantidad que alcanza el saldo, cortada (no redondeada) a DECIMALES_CANTIDAD para no pasarse. */
export function getMaximoCompra(portafolio: Portafolio, ticker: string): number {
  const factor = 10 ** DECIMALES_CANTIDAD
  return Math.floor((portafolio.saldo / portafolio.precios[ticker]) * factor) / factor
}

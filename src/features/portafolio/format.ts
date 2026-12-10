// Formatos chilenos (es-CL) para mostrar montos, cantidades y porcentajes.
import { DECIMALES_CANTIDAD } from './activos'

// El peso chileno no usa decimales: se redondea solo al mostrar, no en los cálculos
const pesos = new Intl.NumberFormat('es-CL', {
  style: 'currency',
  currency: 'CLP',
  maximumFractionDigits: 0,
})
const numero = new Intl.NumberFormat('es-CL', { maximumFractionDigits: DECIMALES_CANTIDAD })
const porcentaje = new Intl.NumberFormat('es-CL', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

/** 1234567.8 → "$1.234.568" */
export const formatCLP = (monto: number) => pesos.format(monto)

/** 0.5 → "0,5" */
export const formatCantidad = (cantidad: number) => numero.format(cantidad)

/** 5.123 → "5,12 %" */
export const formatPorcentaje = (valor: number) => `${porcentaje.format(valor)} %`

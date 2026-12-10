// Estado del portafolio en React: une la lógica (logic.ts) con la persistencia (storage.ts).
import { useEffect, useState } from 'react'
import {
  buyActivo,
  createPortafolioInicial,
  getResumen,
  sellActivo,
  simulateMercado,
} from './logic'
import { loadPortafolio, savePortafolio } from './storage'

/**
 * Portafolio, sus totales y las acciones de la pantalla.
 * buyActivo/sellActivo lanzan Error si la operación no es válida; en ese caso el estado no cambia.
 */
export function usePortafolio() {
  // Se pasa la función (sin llamarla): React lee localStorage solo la primera vez
  const [portafolio, setPortafolio] = useState(loadPortafolio)

  // Cada vez que cambia el portafolio, se guarda
  useEffect(() => savePortafolio(portafolio), [portafolio])

  return {
    portafolio,
    resumen: getResumen(portafolio),
    buyActivo: (ticker: string, cantidad: number) =>
      setPortafolio(buyActivo(portafolio, ticker, cantidad)),
    sellActivo: (ticker: string, cantidad: number) =>
      setPortafolio(sellActivo(portafolio, ticker, cantidad)),
    simulateMercado: () => setPortafolio(simulateMercado(portafolio)),
    resetPortafolio: () => setPortafolio(createPortafolioInicial()),
  }
}

// Pruebas unitarias de la lógica de cálculo: compra, venta, rentabilidad y simulación de mercado.
import { describe, expect, it } from 'vitest'
import { SALDO_INICIAL } from './activos'
import {
  buyActivo,
  createPortafolioInicial,
  getResumen,
  sellActivo,
  simulateMercado,
} from './logic'

describe('compra', () => {
  it('descuenta el costo del saldo y crea la posición', () => {
    const portafolio = buyActivo(createPortafolioInicial(), 'AAPL', 2) // 2 × 180.000

    expect(portafolio.saldo).toBe(SALDO_INICIAL - 360_000)
    expect(portafolio.posiciones.AAPL).toEqual({ cantidad: 2, invertido: 360_000 })
  })

  it('rechaza una compra mayor que el saldo', () => {
    expect(() => buyActivo(createPortafolioInicial(), 'BTC', 1)).toThrow('Saldo insuficiente')
  })

  it('acumula el costo al comprar el mismo activo a precios distintos (costo promedio)', () => {
    let portafolio = buyActivo(createPortafolioInicial(), 'AAPL', 1) // a 180.000
    portafolio.precios.AAPL = 200_000
    portafolio = buyActivo(portafolio, 'AAPL', 1) // a 200.000

    expect(portafolio.posiciones.AAPL).toEqual({ cantidad: 2, invertido: 380_000 })
  })
})

describe('venta', () => {
  it('suma lo vendido al saldo y descuenta lo invertido en proporción', () => {
    const comprado = buyActivo(createPortafolioInicial(), 'AAPL', 4) // invertido 720.000
    const portafolio = sellActivo(comprado, 'AAPL', 1)

    expect(portafolio.saldo).toBe(comprado.saldo + 180_000)
    expect(portafolio.posiciones.AAPL).toEqual({ cantidad: 3, invertido: 540_000 })
  })

  it('rechaza una venta mayor que la posición', () => {
    const comprado = buyActivo(createPortafolioInicial(), 'AAPL', 1)

    expect(() => sellActivo(comprado, 'AAPL', 2)).toThrow('No puedes vender más')
  })

  it('al vender todo la posición desaparece, aunque haya decimales (0,1 + 0,2)', () => {
    let portafolio = buyActivo(createPortafolioInicial(), 'ETH', 0.1)
    portafolio = buyActivo(portafolio, 'ETH', 0.2) // en JavaScript da 0,30000000000000004
    portafolio = sellActivo(portafolio, 'ETH', 0.3)

    expect(portafolio.posiciones.ETH).toBeUndefined()
  })
})

describe('rentabilidad', () => {
  it('es 0 % sin posiciones', () => {
    expect(getResumen(createPortafolioInicial()).rentabilidad).toBe(0)
  })

  it('compara el valor actual de las posiciones con lo invertido', () => {
    const portafolio = buyActivo(createPortafolioInicial(), 'AAPL', 2) // invertido 360.000
    portafolio.precios.AAPL = 198_000 // sube 10 %

    const resumen = getResumen(portafolio)
    expect(resumen.valorPosiciones).toBe(396_000)
    expect(resumen.ganancia).toBe(36_000)
    expect(resumen.rentabilidad).toBeCloseTo(10)
  })
})

describe('simular mercado', () => {
  // Con un random fijo el resultado es predecible: 1 → +10 %, 0 → −10 %
  it('cambia cada precio dentro de ±10 %', () => {
    const inicial = createPortafolioInicial()

    expect(simulateMercado(inicial, () => 1).precios.AAPL).toBeCloseTo(198_000)
    expect(simulateMercado(inicial, () => 0).precios.AAPL).toBeCloseTo(162_000)
  })
})

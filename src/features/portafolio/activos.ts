// Catálogo fijo de activos y constantes del simulador (valores del enunciado).

/** Saldo con el que parte el usuario, en CLP. */
export const SALDO_INICIAL = 1_000_000

/** "Simular mercado" mueve cada precio al azar entre −10 % y +10 %. */
export const VARIACION_MAXIMA = 0.1

/** Decimales permitidos en la cantidad (8, como el satoshi: 0,00000001 BTC). */
export const DECIMALES_CANTIDAD = 8

export type Activo = {
  ticker: string
  nombre: string
  precioInicial: number
}

/** Para agregar un activo basta con una línea nueva aquí. */
export const ACTIVOS: Activo[] = [
  { ticker: 'AAPL', nombre: 'Apple', precioInicial: 180_000 },
  { ticker: 'MSFT', nombre: 'Microsoft', precioInicial: 390_000 },
  { ticker: 'BTC', nombre: 'Bitcoin', precioInicial: 60_000_000 },
  { ticker: 'ETH', nombre: 'Ethereum', precioInicial: 3_200_000 },
  { ticker: 'USDCLP', nombre: 'Dólar', precioInicial: 950 },
]

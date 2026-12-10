import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ACTIVOS } from '../activos'
import { formatCantidad, formatCLP } from '../format'
import { getMaximoCompra } from '../logic'
import { cantidadSchema, type Portafolio } from '../schema'

type Props = {
  portafolio: Portafolio
  onBuy: (ticker: string, cantidad: number) => void
  onSell: (ticker: string, cantidad: number) => void
}

/**
 * Formulario para comprar o vender: elige activo y cantidad.
 * zod valida el formato de la cantidad; logic.ts valida saldo y posición (lanza Error con el motivo).
 */
export function OperacionForm({ portafolio, onBuy, onSell }: Props) {
  const [ticker, setTicker] = useState(ACTIVOS[0].ticker)
  const [texto, setTexto] = useState('')
  const [error, setError] = useState('')
  const [exito, setExito] = useState('')

  const precio = portafolio.precios[ticker]
  const cantidad = cantidadSchema.safeParse(texto)

  function operar(operacion: typeof onBuy, verbo: 'Compraste' | 'Vendiste') {
    setExito('')
    if (!cantidad.success) return setError(cantidad.error.issues[0].message)
    try {
      operacion(ticker, cantidad.data)
      // Confirma qué se hizo: el formulario se limpia y sin este mensaje no queda rastro de la operación
      setExito(
        `${verbo} ${formatCantidad(cantidad.data)} ${ticker} por ${formatCLP(cantidad.data * precio)}`,
      )
      setTexto('')
      setError('')
    } catch (e) {
      setError((e as Error).message) // mensaje de buyActivo/sellActivo, p. ej. "Saldo insuficiente…"
    }
  }

  return (
    <div className="grid gap-4">
      {/* Activo */}
      <div className="grid gap-2">
        <Label htmlFor="activo">Activo</Label>
        <select
          id="activo"
          value={ticker}
          onChange={(e) => {
            setTicker(e.target.value)
            setError('')
            setExito('')
          }}
          className="h-9 rounded-md border bg-transparent px-3 text-sm"
        >
          {ACTIVOS.map((activo) => (
            <option key={activo.ticker} value={activo.ticker}>
              {activo.ticker} – {activo.nombre}
            </option>
          ))}
        </select>
      </div>

      {/* Cantidad */}
      <div className="grid gap-2">
        <Label htmlFor="cantidad">Cantidad</Label>
        <Input
          id="cantidad"
          inputMode="decimal"
          placeholder="Ej: 0,5"
          value={texto}
          onChange={(e) => {
            setTexto(e.target.value)
            setExito('')
          }}
        />
        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}
        {exito && (
          <p role="status" className="text-sm text-green-600">
            {exito}
          </p>
        )}
      </div>

      {/* Ayuda: monto estimado y máximos */}
      <div className="text-sm text-muted-foreground">
        <p>Monto estimado: {cantidad.success ? formatCLP(cantidad.data * precio) : '—'}</p>
        <p>Puedes comprar hasta: {formatCantidad(getMaximoCompra(portafolio, ticker))}</p>
        <p>Tienes: {formatCantidad(portafolio.posiciones[ticker]?.cantidad ?? 0)}</p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <Button onClick={() => operar(onBuy, 'Compraste')}>Comprar</Button>
        <Button variant="outline" onClick={() => operar(onSell, 'Vendiste')}>
          Vender
        </Button>
      </div>
    </div>
  )
}

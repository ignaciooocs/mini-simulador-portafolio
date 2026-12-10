import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { formatCantidad, formatCLP } from '../format'
import type { Portafolio } from '../schema'

/** Posiciones vigentes: cantidad, precio actual y valor (cantidad × precio). */
export function PosicionesTable({ portafolio }: { portafolio: Portafolio }) {
  const posiciones = Object.entries(portafolio.posiciones)

  if (posiciones.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        Aún no tienes posiciones. Compra un activo para empezar.
      </p>
    )
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Activo</TableHead>
          <TableHead className="text-right">Cantidad</TableHead>
          <TableHead className="text-right">Precio</TableHead>
          <TableHead className="text-right">Valor</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {posiciones.map(([ticker, posicion]) => {
          const precio = portafolio.precios[ticker]
          return (
            <TableRow key={ticker}>
              <TableCell className="font-medium">{ticker}</TableCell>
              <TableCell className="text-right">{formatCantidad(posicion.cantidad)}</TableCell>
              <TableCell className="text-right">{formatCLP(precio)}</TableCell>
              <TableCell className="text-right">{formatCLP(posicion.cantidad * precio)}</TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}

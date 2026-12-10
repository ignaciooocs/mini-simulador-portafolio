import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { ACTIVOS } from '../activos'
import { formatCLP } from '../format'

/** Activos disponibles con su precio actual (cambia con "Simular mercado"). */
export function ActivosTable({ precios }: { precios: Record<string, number> }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Activo</TableHead>
          <TableHead>Nombre</TableHead>
          <TableHead className="text-right">Precio actual</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {ACTIVOS.map((activo) => (
          <TableRow key={activo.ticker}>
            <TableCell className="font-medium">{activo.ticker}</TableCell>
            <TableCell>{activo.nombre}</TableCell>
            <TableCell className="text-right">{formatCLP(precios[activo.ticker])}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

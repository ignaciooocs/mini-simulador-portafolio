import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { formatCLP, formatPorcentaje } from '../format'
import type { Resumen } from '../logic'

type Props = { saldo: number; resumen: Resumen }

/** Cuatro tarjetas: saldo, valor de posiciones, valor total y rentabilidad. */
export function ResumenCards({ saldo, resumen }: Props) {
  // Se compara en pesos redondeados: un residuo de decimales no debe pintar de rojo un 0 %
  const ganancia = Math.round(resumen.ganancia)
  const color = ganancia > 0 ? 'text-green-600' : ganancia < 0 ? 'text-red-600' : ''

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Tarjeta titulo="Saldo disponible" valor={formatCLP(saldo)} />
      <Tarjeta titulo="Valor de posiciones" valor={formatCLP(resumen.valorPosiciones)} />
      <Tarjeta
        titulo="Valor total del portafolio"
        valor={formatCLP(resumen.valorTotal)}
        ayuda="Saldo disponible + valor de posiciones"
      />
      <Tarjeta
        titulo="Rentabilidad"
        valor={formatPorcentaje(resumen.rentabilidad)}
        color={color}
        ayuda="(Valor de posiciones − invertido) ÷ invertido. Solo cuenta lo que tienes hoy."
        detalle={`${ganancia < 0 ? 'Pérdida' : 'Ganancia'} de ${formatCLP(Math.abs(ganancia))} sobre ${formatCLP(resumen.invertido)} invertidos`}
      />
    </div>
  )
}

type TarjetaProps = {
  titulo: string
  valor: string
  color?: string
  detalle?: string
  /** Texto del tooltip que explica cómo se calcula el valor. */
  ayuda?: string
}

function Tarjeta({ titulo, valor, color = '', detalle, ayuda }: TarjetaProps) {
  return (
    // aria-label: los tests encuentran cada tarjeta por su título
    <Card aria-label={titulo}>
      <CardHeader>
        <CardDescription className="flex items-center gap-1">
          {titulo}
          {ayuda && (
            <Tooltip>
              <TooltipTrigger
                aria-label={`Cómo se calcula: ${titulo}`}
                className="grid size-4 place-items-center rounded-full border text-[10px] leading-none"
              >
                ?
              </TooltipTrigger>
              <TooltipContent>{ayuda}</TooltipContent>
            </Tooltip>
          )}
        </CardDescription>
        <CardTitle className={`text-2xl ${color}`}>{valor}</CardTitle>
        {detalle && <p className="text-xs text-muted-foreground">{detalle}</p>}
      </CardHeader>
    </Card>
  )
}

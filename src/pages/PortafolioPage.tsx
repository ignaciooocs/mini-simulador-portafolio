import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { VARIACION_MAXIMA } from '@/features/portafolio/activos'
import { ActivosTable } from '@/features/portafolio/components/ActivosTable'
import { OperacionForm } from '@/features/portafolio/components/OperacionForm'
import { PosicionesTable } from '@/features/portafolio/components/PosicionesTable'
import { ResumenCards } from '@/features/portafolio/components/ResumenCards'
import { usePortafolio } from '@/features/portafolio/hooks'

/** Única pantalla: resumen arriba, activos y posiciones a la izquierda, formulario a la derecha. */
export function PortafolioPage() {
  const { portafolio, resumen, buyActivo, sellActivo, simulateMercado, resetPortafolio } =
    usePortafolio()

  function reiniciar() {
    if (confirm('¿Reiniciar el portafolio? Se pierden las posiciones.')) resetPortafolio()
  }

  return (
    <main className="mx-auto grid max-w-6xl gap-6 p-4 sm:p-8">
      {/* Encabezado */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Simulador de portafolio</h1>
        <div className="flex gap-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button onClick={simulateMercado}>Simular mercado</Button>
            </TooltipTrigger>
            <TooltipContent>
              Cambia cada precio al azar entre −{VARIACION_MAXIMA * 100} % y +
              {VARIACION_MAXIMA * 100} %
            </TooltipContent>
          </Tooltip>
          <Button variant="outline" onClick={reiniciar}>
            Reiniciar
          </Button>
        </div>
      </header>

      <ResumenCards saldo={portafolio.saldo} resumen={resumen} />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Activos y posiciones */}
        <div className="grid gap-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Activos</CardTitle>
            </CardHeader>
            <CardContent>
              <ActivosTable precios={portafolio.precios} />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Posiciones</CardTitle>
            </CardHeader>
            <CardContent>
              <PosicionesTable portafolio={portafolio} />
            </CardContent>
          </Card>
        </div>

        {/* Comprar / vender */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Comprar o vender</CardTitle>
          </CardHeader>
          <CardContent>
            <OperacionForm portafolio={portafolio} onBuy={buyActivo} onSell={sellActivo} />
          </CardContent>
        </Card>
      </div>
    </main>
  )
}

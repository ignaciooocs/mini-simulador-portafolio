// Esqueleto de la pantalla del simulador: misma grilla que PortafolioPage, con bloques grises en vez de datos.
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

/** Se muestra mientras se descarga el código de la pantalla (ver main.tsx). */
export function PortafolioSkeleton() {
  return (
    <main
      className="mx-auto grid max-w-6xl gap-6 p-4 sm:p-8"
      aria-busy="true"
      aria-label="Cargando simulador"
    >
      {/* Encabezado */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <Skeleton className="h-8 w-64" />
        <div className="flex gap-2">
          <Skeleton className="h-9 w-36" />
          <Skeleton className="h-9 w-24" />
        </div>
      </header>

      {/* Tarjetas de resumen */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <Card key={i}>
            <CardHeader className="gap-3">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-7 w-40" />
            </CardHeader>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Activos y posiciones */}
        <div className="grid gap-6 lg:col-span-2">
          <TablaSkeleton filas={5} />
          <TablaSkeleton filas={2} />
        </div>

        {/* Comprar / vender */}
        <Card className="h-fit">
          <CardHeader>
            <Skeleton className="h-5 w-40" />
          </CardHeader>
          <CardContent className="grid gap-4">
            <Skeleton className="h-9 w-full" />
            <Skeleton className="h-9 w-full" />
            <Skeleton className="h-16 w-full" />
            <div className="grid grid-cols-2 gap-2">
              <Skeleton className="h-9" />
              <Skeleton className="h-9" />
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}

function TablaSkeleton({ filas }: { filas: number }) {
  return (
    <Card>
      <CardHeader>
        <Skeleton className="h-5 w-28" />
      </CardHeader>
      <CardContent className="grid gap-3">
        {Array.from({ length: filas }, (_, i) => (
          <Skeleton key={i} className="h-6 w-full" />
        ))}
      </CardContent>
    </Card>
  )
}

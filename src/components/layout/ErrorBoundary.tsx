// Pantalla de error: si algo falla al dibujar la app, se muestra esto en vez de una página en blanco.
import { Component, type ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { clearPortafolio } from '@/features/portafolio/storage'

type Props = { children: ReactNode }
type State = { error: Error | null }

/**
 * Captura errores de render de sus hijos.
 * Es una clase porque React solo permite atrapar errores de render con getDerivedStateFromError.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  // La causa más probable son datos guardados inválidos: se borran y se recarga desde cero
  private reiniciar = () => {
    clearPortafolio()
    location.reload()
  }

  render() {
    if (!this.state.error) return this.props.children

    return (
      <main className="grid min-h-screen place-items-center p-4">
        <Card className="w-full max-w-md" role="alert">
          <CardHeader>
            <CardTitle>Algo salió mal</CardTitle>
            <CardDescription>
              No pudimos mostrar el simulador. Puedes reintentar o reiniciar el portafolio.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex gap-2">
            <Button onClick={() => location.reload()}>Reintentar</Button>
            <Button variant="outline" onClick={this.reiniciar}>
              Reiniciar portafolio
            </Button>
          </CardContent>
        </Card>
      </main>
    )
  }
}

# Mini simulador de portafolio

Aplicación web que simula invertir $1.000.000 CLP en 5 activos con precios fijos (AAPL, MSFT, BTC, ETH, USDCLP): comprar y vender por cantidad, simular el mercado y ver la rentabilidad. No tiene backend: los datos se guardan en `localStorage`.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS · shadcn/ui · Zod · Vitest · Playwright

## Cómo ejecutarlo
Requisitos: Node.js 20.19+ o 22.12+.

```bash
npm install
npm run dev        # abre http://localhost:5173
```

## Cómo correr las pruebas
| Comando | Qué hace |
|---|---|
| `npm test` | Pruebas unitarias de la lógica (compra, venta, rentabilidad, simulación) y prueba de componente (comprar: saldo y mensaje de confirmación) |
| `npm run e2e` | Prueba en navegador: comprar → recargar → sigue ahí. La primera vez: `npx playwright install chromium` |
| `npm run check` | Typecheck + lint + pruebas + build |

## Funcionalidades
- Parte con un saldo de $1.000.000 CLP.
- Comprar y vender cada activo indicando la cantidad (hasta 8 decimales, con coma o punto), con monto estimado y máximo que se puede comprar.
- No deja comprar más de lo que permite el saldo ni vender más de lo que se tiene (mensajes en español).
- Confirma cada operación: "Compraste 2 AAPL por $360.000".
- Muestra saldo disponible, valor de las posiciones, valor total del portafolio y rentabilidad (% y $). El **?** junto al valor total y la rentabilidad explica cómo se calculan.
- Botón **Simular mercado**: cambia cada precio al azar entre −10 % y +10 %.
- Botón **Reiniciar** (pide confirmación).
- Los datos se mantienen al recargar la página.
- Mientras carga se ve un esqueleto de la pantalla; si algo falla, una pantalla de error con **Reintentar** y **Reiniciar portafolio**.

## Reglas de negocio
- **Comprar:** costo = cantidad × precio actual. Se rechaza si el costo supera el saldo.
- **Vender:** se rechaza si la cantidad supera lo que se tiene. Si se vende todo, la posición desaparece.
- **Invertido:** lo que costaron las posiciones que se tienen hoy. Al vender, baja en la misma proporción que la cantidad.
- **Rentabilidad % = (valor actual de las posiciones − invertido) / invertido × 100.** Sin posiciones es 0 %.
- **Simular mercado:** cada precio se multiplica por (1 + variación), con variación al azar entre −0,10 y +0,10.
- **Decimales:** en JavaScript 0,1 + 0,2 = 0,30000000000000004, así que al comparar se usa un margen mínimo (`TOLERANCIA = 1e-9`) para que "vender todo" o "comprar con todo el saldo" funcionen.
- **Montos** en pesos chilenos sin decimales (se redondea solo al mostrar).

## Estructura
```
src/
  features/portafolio/
    activos.ts      catálogo de activos y constantes (SALDO_INICIAL, VARIACION_MAXIMA, DECIMALES_CANTIDAD)
    logic.ts        lógica pura: buyActivo, sellActivo, simulateMercado, getResumen  (+ logic.test.ts)
    schema.ts       validación con Zod: cantidad del formulario y datos guardados
    storage.ts      leer y guardar en localStorage
    hooks.ts        usePortafolio: estado + guardado automático + acciones
    format.ts       formato chileno de pesos, cantidades y porcentajes
    components/     ResumenCards, ActivosTable, OperacionForm, PosicionesTable, PortafolioSkeleton
  pages/PortafolioPage.tsx   la pantalla (+ prueba de componente)
  components/layout/ErrorBoundary.tsx   pantalla de error
  components/ui/             componentes de shadcn/ui
  main.tsx                   carga la pantalla (lazy + Suspense con el esqueleto, dentro de ErrorBoundary)
e2e/portafolio.spec.ts       prueba en navegador
```
Flujo: **pantalla → `usePortafolio` → `logic.ts` (cálculos) + `storage.ts` (localStorage)**.

## Decisiones técnicas
- **Lógica pura separada de React:** `logic.ts` recibe el portafolio y devuelve uno nuevo, sin tocar la pantalla ni `localStorage`. Así se prueba fácil y la pantalla solo muestra.
- **Validación en dos pasos:** Zod revisa que lo escrito sea un número válido (`schema.ts`); después `logic.ts` revisa que alcance el saldo o que se tenga la cantidad a vender.
- **Errores con `throw`:** si una compra o venta no es válida, la función lanza un `Error` con el motivo; el formulario lo atrapa y lo muestra.
- **Azar inyectable:** `simulateMercado(portafolio, random)` recibe la función aleatoria, así en las pruebas uso un valor fijo.
- **Datos guardados validados con Zod:** si lo guardado está corrupto, se parte de cero en vez de romper la app.
- **Pantalla de error (`ErrorBoundary`):** si algo falla al dibujar, se ve un mensaje con opciones en vez de una página en blanco. "Reiniciar portafolio" borra lo guardado, por si eso causó el error.

## Uso de IA
Usé IA (Claude Code) como asistente para acelerar: definí las reglas y los criterios, revisé y probé cada cambio, y simplifiqué el código para poder explicar cada parte.

## Tiempo invertido
Cerca de 1 h 05 min (11:26 → 12:30), contando una primera versión que rehice más simple para que fuera fácil de explicar.

## Qué mejoraría con más tiempo
- Historial de operaciones y gráfico del valor del portafolio.
- Mostrar cuánto cambió cada precio en la última simulación.
- Separar la ganancia de las ventas de la ganancia de lo que todavía se tiene.
- Más pruebas de la pantalla: vender, simular mercado y reiniciar.
- Que las ayudas (**?**) se abran con un toque en el celular (hoy funcionan con mouse y teclado).

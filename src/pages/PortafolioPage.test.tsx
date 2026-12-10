// Prueba de componente: comprar desde la pantalla y ver el saldo actualizado.
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, it } from 'vitest'
import { PortafolioPage } from './PortafolioPage'

beforeEach(() => localStorage.clear()) // cada test parte con el portafolio inicial

it('al comprar 2 AAPL el saldo baja de $1.000.000 a $640.000', async () => {
  const user = userEvent.setup()
  render(<PortafolioPage />)
  const saldo = screen.getByLabelText('Saldo disponible')
  expect(within(saldo).getByText('$1.000.000')).toBeInTheDocument()

  await user.selectOptions(screen.getByLabelText('Activo'), 'AAPL')
  await user.type(screen.getByLabelText('Cantidad'), '2')
  await user.click(screen.getByRole('button', { name: 'Comprar' }))

  expect(within(saldo).getByText('$640.000')).toBeInTheDocument()
  expect(screen.getByRole('status')).toHaveTextContent('Compraste 2 AAPL por $360.000')
})

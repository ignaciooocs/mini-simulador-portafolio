// Prueba en un navegador real: lo comprado sigue ahí después de recargar la página.
import { expect, test } from '@playwright/test'

test('comprar → recargar → el saldo y la posición siguen ahí', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('Cantidad').fill('1,5') // 1,5 AAPL = $270.000
  await page.getByRole('button', { name: 'Comprar' }).click()
  await expect(page.getByLabel('Saldo disponible')).toContainText('$730.000')

  await page.reload()

  await expect(page.getByLabel('Saldo disponible')).toContainText('$730.000')
  await expect(page.getByRole('cell', { name: '1,5', exact: true })).toBeVisible()
})

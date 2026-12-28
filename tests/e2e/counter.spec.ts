import { expect, test } from '@playwright/test'

test('renders the app heading', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { level: 1, name: 'React + Redux Toolkit' })).toBeVisible()
})

test('increments the counter', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText('count: 0')).toBeVisible()

  const increment = page.getByRole('button', { name: '+', exact: true })
  await increment.click()
  await increment.click()

  await expect(page.getByText('count: 2')).toBeVisible()
})

test('increments the counter by amount', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText('count: 0')).toBeVisible()

  await page.getByRole('button', { name: '+5', exact: true }).click()

  await expect(page.getByText('count: 5')).toBeVisible()
})

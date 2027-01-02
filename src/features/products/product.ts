// A product as the API returns it. Prices are whole cents (1299 means $12.99), never floats,
// so sums stay exact. See utils/format-price.ts for the display.
export type Product = {
  id: number
  name: string
  description: string
  priceCents: number
}

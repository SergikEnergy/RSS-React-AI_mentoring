// A product as the fake API returns it. Prices are whole cents (1299 means $12.99).
export type Product = {
  id: number
  name: string
  category: string
  priceCents: number
  stock: number
}

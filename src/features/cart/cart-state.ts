/*
 * 7. Cart item storage: the cart is a normalized object keyed by product id, not an array.
 * Adding, changing or removing a line is a direct lookup by id (state.items[id]), not a search
 * through a list, so each update stays small and cheap, and an id can never appear twice.
 *
 * Only the id and the count are stored. The name and price come from the products slice, through
 * selectors (select-cart-lines.ts). That way a price change in the catalogue is never out of date
 * in the cart, and the cart holds no duplicated data.
 */
export type CartState = {
  items: Record<number, { id: number; quantity: number }>
}

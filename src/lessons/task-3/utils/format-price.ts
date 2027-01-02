/*
 * Prices are stored as whole cents, so all the maths is exact. Dividing by 100 happens only here,
 * at display time. 1299 becomes "$12.99".
 */
const formatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

export const formatPrice = (cents: number) => formatter.format(cents / 100)

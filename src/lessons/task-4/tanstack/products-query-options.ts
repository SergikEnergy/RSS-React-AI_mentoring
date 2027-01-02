import { queryOptions } from '@tanstack/react-query'
import { getProducts } from '../api/get-products'

/*
 * The query key is ['products', category]. The category is part of the key, so each filter has its
 * own cache entry, and switching back to a category shows its cached data at once.
 *
 * Keeping the options in one place lets useQuery, fetchQuery and the mutation update code share
 * the same key. A typo in a key would create a second, separate cache entry.
 */
export const productsQueryOptions = (category: string) =>
  queryOptions({
    queryKey: ['products', category],
    queryFn: () => getProducts(category),
  })

import { QueryClientProvider } from '@tanstack/react-query'
import { ProductsPanel } from '../products-panel'
import { queryClient } from '../query-client'

/*
 * The provider makes the QueryClient available to every component below it, as ThemeProvider does
 * for the theme in Task 3. Without it, useQuery throws an error.
 */
export const TanstackQueryDemo = () => (
  <QueryClientProvider client={queryClient}>
    <ProductsPanel />
  </QueryClientProvider>
)

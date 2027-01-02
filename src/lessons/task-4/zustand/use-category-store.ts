import { create } from 'zustand'

/*
 * Zustand holds the client state: which category the user picked. It is not server data, so it does
 * not belong in the query cache. TanStack Query fetches the products, and Zustand remembers the
 * filter. Each part does the job it is good at.
 */
type CategoryStore = {
  category: string
  setCategory: (category: string) => void
}

export const useCategoryStore = create<CategoryStore>()((set) => ({
  category: 'all',
  setCategory: (category) => set({ category }),
}))

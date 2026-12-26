import { createContext, useContext } from 'react'

import type { Product } from './data'

export interface SiteActions {
  openProduct: (product: Product) => void
  openSearch: () => void
}

export const SiteActionsContext = createContext<SiteActions | null>(null)

export function useSiteActions() {
  const ctx = useContext(SiteActionsContext)
  if (!ctx) throw new Error('useSiteActions must be used inside SiteActionsContext.Provider')
  return ctx
}

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { toast } from 'sonner'

import type { Product } from './data'

export interface EnquiryItem {
  key: string
  id: string
  name: string
  detail?: string
  qty: number
  image?: string
  imageSmall?: string
  blend?: boolean
}

interface EnquiryContextValue {
  items: EnquiryItem[]
  count: number
  totalQty: number
  open: boolean
  setOpen: (open: boolean) => void
  addItem: (item: Omit<EnquiryItem, 'qty' | 'key'> & { qty?: number }) => void
  addProduct: (product: Product, detail?: string, qty?: number) => void
  updateQty: (key: string, qty: number) => void
  removeItem: (key: string) => void
  clear: () => void
}

const STORAGE_KEY = 'ragam-enquiry-v1'
const EnquiryContext = createContext<EnquiryContextValue | null>(null)

function loadItems(): EnquiryItem[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as EnquiryItem[]
    return Array.isArray(parsed)
      ? parsed.filter((i) => i && typeof i.id === 'string' && typeof i.qty === 'number')
      : []
  } catch {
    return []
  }
}

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<EnquiryItem[]>(loadItems)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* storage may be unavailable in private modes — ignore */
    }
  }, [items])

  const addItem = useCallback<EnquiryContextValue['addItem']>((incoming) => {
    const qty = Math.max(1, Math.round(incoming.qty ?? 1))
    const key = `${incoming.id}::${(incoming.detail ?? '').trim().toLowerCase()}`
    setItems((prev) => {
      const existing = prev.find((i) => i.key === key)
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i))
      }
      return [...prev, { ...incoming, key, qty }]
    })
    toast.success('Added to your enquiry', {
      description: incoming.name,
      duration: 2600,
    })
  }, [])

  const addProduct = useCallback<EnquiryContextValue['addProduct']>(
    (product, detail, qty = 1) => {
      addItem({
        id: product.id,
        name: product.name,
        detail,
        qty,
        image: product.image,
        imageSmall: product.imageSmall,
        blend: product.blend,
      })
    },
    [addItem],
  )

  const updateQty = useCallback((key: string, qty: number) => {
    setItems((prev) =>
      prev.map((i) => (i.key === key ? { ...i, qty: Math.min(99999, Math.max(1, qty || 1)) } : i)),
    )
  }, [])

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key))
  }, [])

  const clear = useCallback(() => setItems([]), [])

  const value = useMemo<EnquiryContextValue>(
    () => ({
      items,
      count: items.length,
      totalQty: items.reduce((sum, i) => sum + i.qty, 0),
      open,
      setOpen,
      addItem,
      addProduct,
      updateQty,
      removeItem,
      clear,
    }),
    [items, open, addItem, addProduct, updateQty, removeItem, clear],
  )

  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext)
  if (!ctx) throw new Error('useEnquiry must be used inside <EnquiryProvider>')
  return ctx
}

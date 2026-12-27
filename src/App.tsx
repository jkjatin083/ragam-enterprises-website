import { useMemo, useState } from 'react'
import { MotionConfig } from 'motion/react'

import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Capabilities } from '@/components/site/Capabilities'
import { CapabilityMarquee } from '@/components/site/CapabilityMarquee'
import { CommandMenu } from '@/components/site/CommandMenu'
import { Configurator } from '@/components/site/Configurator'
import { CtaBand } from '@/components/site/CtaBand'
import { EnquirySheet } from '@/components/site/EnquirySheet'
import { Faq } from '@/components/site/Faq'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { Hero } from '@/components/site/Hero'
import { Industries } from '@/components/site/Industries'
import { Process } from '@/components/site/Process'
import { ProductCatalog } from '@/components/site/ProductCatalog'
import { Product3DStudio } from '@/components/site/Product3DStudio'
import { ProductDialog } from '@/components/site/ProductDialog'
import { ScrollProgress } from '@/components/site/ScrollProgress'
import { Story } from '@/components/site/Story'
import type { Product } from '@/lib/data'
import { EnquiryProvider } from '@/lib/enquiry'
import { SiteActionsContext, type SiteActions } from '@/lib/site-context'

function Site() {
  const [activeProduct, setActiveProduct] = useState<Product | null>(null)
  const [productOpen, setProductOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  const actions = useMemo<SiteActions>(
    () => ({
      openProduct: (product) => {
        setActiveProduct(product)
        setProductOpen(true)
      },
      openSearch: () => setSearchOpen(true),
    }),
    [],
  )

  return (
    <SiteActionsContext.Provider value={actions}>
      <a
        href="#products"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink focus:shadow-lg"
      >
        Skip to products
      </a>

      <div className="relative min-h-screen overflow-x-clip bg-paper">
        <ScrollProgress />
        <Header />
        <main>
          <Hero />
          <CapabilityMarquee />
          <ProductCatalog />
          <Product3DStudio />
          <Capabilities />
          <Story />
          <Configurator />
          <Process />
          <Industries />
          <Faq />
          <CtaBand />
        </main>
        <Footer />

        <ProductDialog product={activeProduct} open={productOpen} onOpenChange={setProductOpen} />
        <EnquirySheet />
        <CommandMenu open={searchOpen} onOpenChange={setSearchOpen} />
        <Toaster />
      </div>
    </SiteActionsContext.Provider>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <EnquiryProvider>
        <TooltipProvider delayDuration={180}>
          <Site />
        </TooltipProvider>
      </EnquiryProvider>
    </MotionConfig>
  )
}

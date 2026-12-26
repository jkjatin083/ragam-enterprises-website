import { ExternalLink, MessageCircleQuestion, Phone } from 'lucide-react'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { COMPANY, FAQS } from '@/lib/data'
import { Reveal, SectionLabel } from './Reveal'

export function Faq() {
  return (
    <section
      id="faq"
      className="relative scroll-mt-20 border-t border-line/60 bg-white py-20 lg:py-24"
      aria-labelledby="faq-heading"
    >
      <div className="container-page grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
        <div>
          <Reveal>
            <SectionLabel index="07">Questions, answered</SectionLabel>
            <h2
              id="faq-heading"
              className="mt-5 font-display text-4xl leading-[1.02] font-semibold tracking-[-0.045em] text-balance text-ink sm:text-[2.9rem]"
            >
              Buying from Ragam, simplified.
            </h2>
            <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-muted-foreground">
              Quick answers on our products, customisation, location and how to get a quotation.
              Still unsure? Our team is one call away.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="mt-7 rounded-[1.6rem] border border-line/80 bg-mist/80 p-5">
            <div className="flex items-start gap-3">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-electric to-aqua text-white shadow-[0_12px_26px_-14px_rgba(22,104,255,0.85)]">
                <MessageCircleQuestion className="size-5" />
              </span>
              <div>
                <p className="font-display text-base font-semibold tracking-[-0.02em] text-ink">
                  Prefer to talk it through?
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Speak with our team in Narela, New Delhi — Monday to Saturday, business hours.
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-col gap-2.5">
              <Button asChild size="lg">
                <a href={COMPANY.phoneHref}>
                  <Phone className="size-4" />
                  {COMPANY.phoneDisplay}
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-white">
                <a href={COMPANY.indiaMartUrl} target="_blank" rel="noreferrer noopener">
                  Message us on IndiaMART
                  <ExternalLink className="size-4" />
                </a>
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.06}>
          <Accordion
            type="single"
            collapsible
            defaultValue="Where is Ragam Enterprises located?"
            className="rounded-[1.75rem] border border-line/80 bg-mist/45 px-5 sm:px-7"
          >
            {FAQS.map((faq) => (
              <AccordionItem key={faq.q} value={faq.q}>
                <AccordionTrigger>{faq.q}</AccordionTrigger>
                <AccordionContent>{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}

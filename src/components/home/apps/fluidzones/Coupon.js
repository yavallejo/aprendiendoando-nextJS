'use client'

import { useLanguage } from '@/components/LanguageProvider'

// The launch promo of fluidzones.com (LAUNCH_PROMO in its landing). Set to null when it ends.
const PROMO = { code: 'ONECLICK', percent: 30 }
const CHECKOUT = 'https://shop.fluidzones.com/checkout/buy/0ec52b19-5738-47e5-8fa5-d39432dd943c'

/** A ticket whose button opens the checkout with the code already applied. */
export function Coupon() {
  const { t } = useLanguage()
  if (!PROMO) return null
  const text = (key) => t(`home.fluidzones.coupon.${key}`).replace('{percent}', PROMO.percent)

  return (
    <div className="mt-4 grid overflow-hidden rounded-[28px] bg-[#2b221c] lg:grid-cols-[1.4fr_1fr]">
      <div className="p-7 sm:p-10">
        <h4 className="max-w-[18ch] text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.05]">{text('title')}</h4>
        <p className="mt-4 max-w-[44ch] text-[1.0625rem] leading-[1.5] text-[#d3c7bd]">{text('text')}</p>
      </div>
      {/* The stub, with the two notches where a ticket is torn */}
      <div className="relative flex flex-col items-start justify-center gap-5 border-t-2 border-dashed border-[#ff7a2f]/60 p-7 sm:p-10 lg:border-l-2 lg:border-t-0">
        <i className="absolute -left-4 -top-[17px] h-8 w-8 rounded-full bg-[#171310] lg:-left-[17px] lg:-top-4" />
        <i className="absolute -right-4 -top-[17px] h-8 w-8 rounded-full bg-[#171310] lg:-bottom-4 lg:-left-[17px] lg:right-auto lg:top-auto" />
        <p className="select-all font-mono text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-none tracking-[0.12em] text-[#ff7a2f]">{PROMO.code}</p>
        <a
          href={`${CHECKOUT}?checkout%5Bdiscount_code%5D=${PROMO.code}`}
          target="_blank"
          rel="noopener"
          className="inline-flex min-h-12 items-center rounded-[10px] bg-[#ff7a2f] px-6 font-semibold text-[#171310] transition-[filter] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          {text('buy')}
        </a>
      </div>
    </div>
  )
}

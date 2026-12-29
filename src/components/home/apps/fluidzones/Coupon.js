'use client'

import { useLanguage } from '@/components/LanguageProvider'
import { useCopy } from '@/components/home/apps/fluidzones/useCopy'

// The launch promo of fluidzones.com (LAUNCH_PROMO in its landing). Set to null when it ends.
const PROMO = { code: 'ONECLICK', percent: 30 }
const CHECKOUT = 'https://shop.fluidzones.com/checkout/buy/0ec52b19-5738-47e5-8fa5-d39432dd943c'

/** Opens the checkout, with the code already applied while the promo lasts. */
export function BuyButton() {
  const { t } = useLanguage()
  return (
    <a
      href={PROMO ? `${CHECKOUT}?checkout%5Bdiscount_code%5D=${PROMO.code}` : CHECKOUT}
      target="_blank"
      rel="noopener"
      className="inline-flex min-h-11 flex-auto items-center justify-center rounded-[10px] border border-white/25 px-4 font-medium transition-colors hover:border-white/50 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
    >
      {t('home.fluidzones.buy')}
    </a>
  )
}

/** The small ticket of fluidzones.com: press it to copy the code. */
export function Coupon() {
  const { t } = useLanguage()
  const [copied, copy] = useCopy(PROMO?.code)
  if (!PROMO) return null
  const text = (key) => t(`home.fluidzones.coupon.${key}`).replace('{percent}', PROMO.percent)

  return (
    <div className="mb-6 mt-6 max-w-[26rem]">
      <p className="text-pretty text-[0.875rem] font-medium leading-[1.5] text-[#ff9a4d]">{text('title')}</p>
      {/* The mask cuts the two notches where a ticket is torn */}
      <button
        type="button"
        onClick={copy}
        className="mt-2.5 flex min-h-12 w-full items-center justify-between gap-4 rounded-xl border border-dashed border-[#ff7a2f]/60 bg-[#ff7a2f]/10 px-6 transition-colors [mask-image:radial-gradient(circle_7px_at_0_50%,transparent_97%,#000),radial-gradient(circle_7px_at_100%_50%,transparent_97%,#000)] [mask-composite:intersect] hover:border-[#ff7a2f] hover:bg-[#ff7a2f]/20 focus-visible:border-solid focus-visible:border-white focus-visible:outline-none"
      >
        <span className="font-mono text-lg font-bold tracking-[0.18em] text-[#ff7a2f]">{PROMO.code}</span>
        <span className="text-[0.9375rem]">{copied ? text('copied') : text('off')}</span>
      </button>
      <p className="mt-2 text-[0.875rem] leading-[1.5] text-[#d3c7bd]">{text('text')}</p>
      <span role="status" className="sr-only">
        {copied && text('copied')}
      </span>
    </div>
  )
}

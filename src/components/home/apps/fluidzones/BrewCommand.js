'use client'

import { Check, Copy } from 'lucide-react'
import { useLanguage } from '@/components/LanguageProvider'
import { useCopy } from '@/components/home/apps/fluidzones/useCopy'

const COMMAND = 'brew install --cask yavallejo/fluidzones/fluidzones'

export function BrewCommand() {
  const { t } = useLanguage()
  const [copied, copy] = useCopy(COMMAND)

  return (
    <div className="flex max-w-[26rem] items-center rounded-[10px] bg-black/40 pl-4">
      <code className="min-w-0 flex-1 py-3 font-mono text-[0.8125rem] leading-5 text-[#f3f1ef] [overflow-wrap:anywhere]">{COMMAND}</code>
      <button
        type="button"
        onClick={copy}
        aria-label={t('home.fluidzones.copy')}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] text-[#c9bdb3] hover:text-white focus-visible:outline-2 focus-visible:outline-[#ff9a4d]"
      >
        {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
      </button>
      <span role="status" className="sr-only">
        {copied && t('home.fluidzones.copied')}
      </span>
    </div>
  )
}

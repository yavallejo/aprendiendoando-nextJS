'use client'

import '@/styles/globals.css'
import { rethinkSans, geist } from '@/lib/fonts'
import { ThemeProvider } from '@/components/ThemeProvider'
import { LanguageProvider } from '@/components/LanguageProvider'
import { ThemeTransition } from '@/components/ThemeTransition'
// These wrap the whole page: loading them with `ssr: false` would leave the server HTML empty.
import { LenisProvider } from '@/components/LenisProvider'
import { GSAPProvider } from '@/components/GSAPProvider'

export function Providers({ children }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      <LanguageProvider>
        <div className={`${rethinkSans.variable} ${geist.variable} font-body`}>
          <LenisProvider>
            <GSAPProvider>
              {children}
              <ThemeTransition />
            </GSAPProvider>
          </LenisProvider>
        </div>
      </LanguageProvider>
    </ThemeProvider>
  )
}


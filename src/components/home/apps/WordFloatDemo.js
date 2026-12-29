'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useLanguage } from '@/components/LanguageProvider'

const ART = '/play/word-float/art'
// The same letters are missing in both words, so changing the language keeps the round
const WORDS = { es: 'TECLADO', en: 'KEYBOARD' }
const MISSING = ['E', 'A']
// The other keys are in neither word
const KEYS = ['A', 'E', 'I', 'M', 'N', 'P', 'S', 'U']
const BALLOONS = [
  { src: 'balloon-0', className: 'left-[10%] top-[8%]', string: 'M25 48 Q30 70 48 84' },
  { src: 'balloon-3', className: 'left-1/2 top-0 -translate-x-1/2', string: 'M50 41 V84' },
  { src: 'balloon-4', className: 'right-[10%] top-[8%]', string: 'M75 48 Q70 70 52 84' },
]
const MOODS = ['happy', 'neutral', 'scared', 'splash', 'celebrate']

/** One round of the game with a few keys: each miss pops one of Floaty's balloons. */
export function WordFloatDemo() {
  const { t, lang } = useLanguage()
  const [guesses, setGuesses] = useState([])
  const word = WORDS[lang] ?? WORDS.es

  const misses = guesses.filter((key) => !MISSING.includes(key)).length
  const won = MISSING.every((key) => guesses.includes(key))
  const lost = misses >= BALLOONS.length
  const over = won || lost
  const mood = won ? 'celebrate' : MOODS[misses]
  const isShown = (letter) => over || !MISSING.includes(letter) || guesses.includes(letter)

  const guess = (key) => {
    if (!over && !guesses.includes(key)) setGuesses([...guesses, key])
  }

  const status = won
    ? t('home.wordFloat.won')
    : lost
      ? t('home.wordFloat.lost')
      : t(`home.wordFloat.left${BALLOONS.length - misses}`)

  return (
    <div className="mx-auto w-full max-w-[21rem]">
      <div className="relative mx-auto aspect-[10/11] w-[15rem]" aria-hidden>
        <svg viewBox="0 0 100 110" className="absolute inset-0 h-full w-full" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth=".8">
          {BALLOONS.map(({ src, string }, i) => i >= misses && <path key={src} d={string} />)}
        </svg>
        {BALLOONS.map(({ src, className }, i) => (
          <div key={src} className={`absolute w-[30%] ${className}`}>
            <Image
              src={`${ART}/${src}.webp`}
              alt=""
              width={188}
              height={256}
              sizes="80px"
              className={`h-auto w-full transition duration-200 ${i < misses ? 'scale-150 opacity-0' : ''}`}
            />
          </div>
        ))}
        <div
          className={`absolute bottom-0 left-1/2 h-[43%] w-[50%] -translate-x-1/2 transition-transform duration-500 ${lost ? 'translate-y-2' : ''}`}
        >
          {MOODS.map((name) => (
            <Image
              key={name}
              src={`${ART}/floaty-${name}.webp`}
              alt=""
              fill
              sizes="120px"
              className={`object-contain ${name === mood ? '' : 'opacity-0'}`}
            />
          ))}
        </div>
      </div>

      <p className="mt-5 flex justify-center gap-1" aria-label={t('home.wordFloat.word')} role="group">
        {[...word].map((letter, i) => {
          const missing = MISSING.includes(letter)
          const shown = isShown(letter)
          return (
            <span
              key={`${word}-${i}`}
              className={`flex h-10 max-w-10 flex-1 items-center justify-center rounded-lg text-lg font-bold ${
                missing && shown ? 'bg-[#22e6a8] text-[#1b0540]' : 'bg-white/20'
              }`}
            >
              {shown ? letter : <span className="sr-only">{t('home.wordFloat.hidden')}</span>}
            </span>
          )
        })}
      </p>

      <div className="mt-5 grid grid-cols-4 gap-2" role="group" aria-label={t('home.wordFloat.keys')}>
        {KEYS.map((key) => {
          const used = guesses.includes(key)
          const right = used && MISSING.includes(key)
          return (
            <button
              key={key}
              type="button"
              // Not `disabled`: that would drop the keyboard focus
              aria-disabled={used || over}
              onClick={() => guess(key)}
              className={`h-11 rounded-lg text-lg font-bold transition-[transform,box-shadow] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                right
                  ? 'translate-y-[3px] bg-[#22e6a8] text-[#1b0540]'
                  : used
                    ? 'translate-y-[3px] bg-[#c4246f] text-white'
                    : `bg-[#ececf2] text-[#33283f] shadow-[0_4px_0_#b9a9dc] ${over ? 'opacity-50' : 'hover:bg-white active:translate-y-[3px] active:shadow-none'}`
              }`}
            >
              {key}
            </button>
          )
        })}
      </div>

      <div className="mt-4 flex min-h-11 items-center justify-center gap-4">
        <p role="status">{status}</p>
        {over && (
          <button
            type="button"
            onClick={() => setGuesses([])}
            className="min-h-11 font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {t('home.wordFloat.again')}
          </button>
        )}
      </div>
    </div>
  )
}

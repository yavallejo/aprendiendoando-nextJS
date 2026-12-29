import { useEffect, useRef, useState } from 'react'

/** Copies `text`. `copied` is true for two seconds after it works. */
export function useCopy(text) {
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      return // The text can still be read and typed by hand
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }
  return [copied, copy]
}

'use client'

import { useEffect, useRef, useState } from 'react'
import { useTheme } from 'next-themes'
import { createClickSound } from './clickSound'
import { KeyboardFallback } from './KeyboardFallback'
import { KEYS, TOPIC_KEYS } from './layout'

const MOBILE = '(max-width: 1023px)'
const REDUCED = '(prefers-reduced-motion: reduce)'
const CODES = new Set(KEYS.map((key) => key.id))

// Browsers that will get the scene wait for it with the space empty: two keyboards in a row look like a glitch.
const WAITING = '[@media(scripting:enabled)_and_(prefers-reduced-motion:no-preference)]:opacity-0'

const load = () => import('./createKeyboardScene')
// The download starts with this file, before React hydrates the page.
if (typeof window !== 'undefined' && !window.matchMedia(REDUCED).matches && !navigator.connection?.saveData) load().catch(() => {})

const themeNow = () => (document.documentElement.classList.contains('dark') ? 'dark' : 'light')

export function KeyboardStage({ topic = 'g', onTopic, keysEnabled, soundEnabled, morphTargetId, className }) {
  const rootRef = useRef(null)
  const hostRef = useRef(null)
  const sceneRef = useRef(null)
  const soundRef = useRef(null)
  const onTopicRef = useRef(onTopic)
  const topicRef = useRef(topic)
  const [ready, setReady] = useState(false)
  const [flat, setFlat] = useState(false) // the scene is not coming
  const [visible, setVisible] = useState(false)
  const { resolvedTheme } = useTheme()

  useEffect(() => {
    onTopicRef.current = onTopic
  }, [onTopic])

  useEffect(() => {
    topicRef.current = topic
    sceneRef.current?.setTopic(topic)
  }, [topic])

  useEffect(() => {
    if (resolvedTheme) sceneRef.current?.setTheme(resolvedTheme)
  }, [resolvedTheme])

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(rootRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const apply = () => sceneRef.current?.setRunning(visible && !document.hidden)
    apply()
    document.addEventListener('visibilitychange', apply)
    return () => document.removeEventListener('visibilitychange', apply)
  }, [visible, ready])

  // Load three and build the scene, only where it is wanted.
  useEffect(() => {
    const host = hostRef.current
    const root = rootRef.current
    const mobileQuery = window.matchMedia(MOBILE)
    const reducedQuery = window.matchMedia(REDUCED)
    let cancelled = false
    let failed = false
    let idle = 0
    let teardown = null

    const stop = () => {
      teardown?.()
      teardown = null
      setReady(false)
    }

    const start = async () => {
      if (reducedQuery.matches) return
      if (navigator.connection?.saveData) return setFlat(true)
      let createKeyboardScene
      try {
        ({ createKeyboardScene } = await load())
      } catch {
        if (!cancelled) setFlat(true)
        return
      }
      if (cancelled || failed || teardown || reducedQuery.matches) return

      const mobile = mobileQuery.matches
      // A fresh canvas each time: a disposed context cannot be reused.
      const canvas = document.createElement('canvas')
      canvas.className = 'absolute inset-0 size-full touch-pan-y translate-y-10 opacity-0 transition-[opacity,translate] duration-700 ease-[cubic-bezier(.22,1,.3,1)]'
      canvas.setAttribute('aria-hidden', 'true')
      host.appendChild(canvas)

      let scene
      try {
        scene = createKeyboardScene(canvas, {
          theme: themeNow(),
          mobile,
          onTopic: (key) => onTopicRef.current?.(key),
          onPress: () => soundRef.current?.play(),
          onFirstFrame: () => {
            canvas.classList.remove('translate-y-10', 'opacity-0')
            setReady(true)
          },
          onContextLost: () => {
            failed = true
            setFlat(true)
            stop()
          },
        })
      } catch {
        canvas.remove()
        setFlat(true)
        return
      }
      sceneRef.current = scene
      scene.setTopic(topicRef.current)

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2)
        scene.resize(host.clientWidth, host.clientHeight, dpr)
      }
      const scroll = () => {
        const target = morphTargetId && document.getElementById(morphTargetId)
        if (!target) return
        const viewport = window.innerHeight
        scene.setMorph((viewport * 0.9 - target.getBoundingClientRect().top) / (viewport * 0.65))
      }
      const observer = new ResizeObserver(() => {
        resize()
        scroll()
      })
      observer.observe(host)
      resize()
      scroll()
      const box = root.getBoundingClientRect()
      scene.setRunning(!document.hidden && box.bottom > 0 && box.top < window.innerHeight)
      window.addEventListener('scroll', scroll, { passive: true })
      window.addEventListener('resize', scroll, { passive: true })

      teardown = () => {
        observer.disconnect()
        window.removeEventListener('scroll', scroll)
        window.removeEventListener('resize', scroll)
        sceneRef.current = null
        scene.dispose()
        canvas.remove()
      }
    }

    const restart = () => {
      stop()
      start()
    }

    // Build the scene when the page has a free moment.
    if (window.requestIdleCallback) idle = window.requestIdleCallback(start, { timeout: 1000 })
    else idle = window.setTimeout(start, 100)
    mobileQuery.addEventListener('change', restart)
    reducedQuery.addEventListener('change', restart)

    return () => {
      cancelled = true
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle)
      else window.clearTimeout(idle)
      mobileQuery.removeEventListener('change', restart)
      reducedQuery.removeEventListener('change', restart)
      stop()
    }
  }, [morphTargetId])

  useEffect(() => {
    if (!soundEnabled) return
    const sound = createClickSound()
    soundRef.current = sound
    return () => {
      soundRef.current = null
      sound?.dispose()
    }
  }, [soundEnabled])

  // The visitor's own keyboard. Never calls preventDefault: typing and shortcuts keep working.
  useEffect(() => {
    if (!keysEnabled || !visible) return
    const held = new Map()

    const releaseAll = () => {
      held.clear()
      sceneRef.current?.releaseAll()
    }
    const down = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return
      if (event.target.closest?.('input, textarea, select, [contenteditable]:not([contenteditable="false"])')) return
      // The typed letter picks the topic, so other layouts than QWERTY work too.
      const letter = event.key?.toLowerCase()
      const isTopic = TOPIC_KEYS.includes(letter)
      const id = isTopic ? `Key${letter.toUpperCase()}` : event.code
      if (!CODES.has(id)) return
      held.set(event.code, id)
      sceneRef.current?.press(id)
      soundRef.current?.play()
      if (isTopic) onTopicRef.current?.(letter)
    }
    const up = (event) => {
      // macOS sends no keyup for keys released while Command is held.
      if (event.key === 'Meta') return releaseAll()
      const id = held.get(event.code)
      if (!id) return
      held.delete(event.code)
      sceneRef.current?.release(id)
    }

    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('blur', releaseAll)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('blur', releaseAll)
      releaseAll()
    }
  }, [keysEnabled, visible])

  return (
    <div className={className}>
      <div ref={rootRef} className="relative h-full min-h-[260px] w-full">
        <div className={`absolute inset-0 transition-opacity duration-300 ${ready ? 'opacity-0' : flat ? '' : WAITING}`}>
          <KeyboardFallback />
        </div>
        {/* The mask keeps the shadow from ending in a straight line. */}
        <div ref={hostRef} className="absolute inset-0 max-lg:[mask-image:linear-gradient(to_top,transparent,#000_10%)] lg:[mask-image:linear-gradient(to_right,transparent,#000_6%)]" />
      </div>
    </div>
  )
}

'use client'

import { useCallback, useState } from 'react'
import { HeroCopy } from '@/components/home/HeroCopy'
import { TopicIndex } from '@/components/home/TopicIndex'
import { KeyboardStage } from '@/components/home/keyboard/KeyboardStage'

/** Hero and article index. Both share the canvas column and the selected topic. */
export function HomeStage({ groups }) {
  const [topic, setTopic] = useState('g')
  // Only key presses are announced, not topics that change while scrolling
  const [announced, setAnnounced] = useState(null)
  const [keysEnabled, setKeysEnabled] = useState(true)
  const [soundEnabled, setSoundEnabled] = useState(false)

  const pressTopic = useCallback((key) => {
    setTopic(key)
    setAnnounced(key)
  }, [])

  const showTopic = useCallback((key) => {
    setTopic(key)
    setAnnounced(null)
  }, [])

  return (
    <div className="mx-auto max-w-[1200px] px-6 lg:grid lg:grid-cols-12 lg:gap-x-6">
      <HeroCopy
        groups={groups}
        topic={topic}
        announced={announced}
        onPreview={showTopic}
        keysEnabled={keysEnabled}
        onToggleKeys={() => setKeysEnabled((on) => !on)}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((on) => !on)}
        board={
          // Bleeds to the right edge on desktop (cqw is the width of <main>)
          <div className="-mx-6 mt-6 h-[260px] lg:col-span-7 lg:col-start-6 lg:row-span-3 lg:row-start-1 lg:ml-0 lg:mr-[calc(-24px-max(0px,(100cqw-1200px)/2))] lg:mt-0 lg:h-auto">
            <div className="h-full lg:sticky lg:top-16 lg:h-[calc(100svh-4rem)]">
              <KeyboardStage
                topic={topic}
                onTopic={pressTopic}
                keysEnabled={keysEnabled}
                soundEnabled={soundEnabled}
                morphTargetId="articulos"
                className="h-full w-full"
              />
            </div>
          </div>
        }
      />
      <TopicIndex groups={groups} onView={showTopic} />
    </div>
  )
}

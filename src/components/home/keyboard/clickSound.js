// A short filtered noise burst, synthesised so there is no audio file to load.
export function createClickSound() {
  const AudioContext = window.AudioContext || window.webkitAudioContext
  if (!AudioContext) return null
  const context = new AudioContext()
  const length = Math.floor(context.sampleRate * 0.03)
  const buffer = context.createBuffer(1, length, context.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 4

  return {
    play() {
      // Browsers may keep the context suspended until a gesture.
      if (context.state === 'suspended') context.resume()
      const source = context.createBufferSource()
      const filter = context.createBiquadFilter()
      const gain = context.createGain()
      source.buffer = buffer
      source.playbackRate.value = 0.9 + Math.random() * 0.2
      filter.type = 'bandpass'
      filter.frequency.value = 2200
      filter.Q.value = 0.8
      gain.gain.value = 0.35
      source.connect(filter).connect(gain).connect(context.destination)
      source.start()
    },
    dispose() {
      context.close()
    },
  }
}

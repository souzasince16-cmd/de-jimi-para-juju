class EmotrapMusicEngine {
  private ctx: AudioContext | null = null
  private timerId: number | null = null
  private playing = false
  private step = 0

  private readonly chords: number[][] = [
    [220.0, 261.63, 329.63, 415.3],
    [174.61, 220.0, 261.63, 349.23],
    [196.0, 246.94, 293.66, 392.0],
    [164.81, 196.0, 246.94, 329.63],
  ]

  private readonly melody: number[] = [
    659.25, 523.25, 493.88, 440.0,
    523.25, 440.0, 392.0, 329.63,
  ]

  start() {
    if (this.playing) return

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      this.ctx = new AudioCtx()
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }

    this.playing = true
    this.step = 0
    this.triggerStep()

    this.timerId = window.setInterval(() => {
      this.step = (this.step + 1) % 8
      this.triggerStep()
    }, 1100)
  }

  pause() {
    this.playing = false
    if (this.timerId !== null) {
      window.clearInterval(this.timerId)
      this.timerId = null
    }
  }

  isPlaying() {
    return this.playing
  }

  private triggerStep() {
    const ctx = this.ctx
    if (!ctx || !this.playing) return

    const now = ctx.currentTime

    if (this.step % 2 === 0) {
      const chordIndex = (this.step / 2) % this.chords.length
      const chord = this.chords[chordIndex]

      const padGain = ctx.createGain()
      padGain.gain.setValueAtTime(0.001, now)
      padGain.gain.exponentialRampToValueAtTime(0.045, now + 0.45)
      padGain.gain.exponentialRampToValueAtTime(0.0008, now + 2.15)
      padGain.connect(ctx.destination)

      chord.forEach((freq) => {
        const osc = ctx.createOscillator()
        osc.type = 'triangle'
        osc.frequency.setValueAtTime(freq, now)
        osc.connect(padGain)
        osc.start(now)
        osc.stop(now + 2.2)
      })

      const subOsc = ctx.createOscillator()
      const subGain = ctx.createGain()
      subOsc.type = 'sine'
      subOsc.frequency.setValueAtTime(chord[0] / 2, now)
      subGain.gain.setValueAtTime(0.001, now)
      subGain.gain.exponentialRampToValueAtTime(0.07, now + 0.08)
      subGain.gain.exponentialRampToValueAtTime(0.001, now + 1.4)
      subOsc.connect(subGain)
      subGain.connect(ctx.destination)
      subOsc.start(now)
      subOsc.stop(now + 1.45)
    }

    const bellFreq = this.melody[this.step % this.melody.length]
    const bellOsc = ctx.createOscillator()
    const bellGain = ctx.createGain()
    bellOsc.type = 'sine'
    bellOsc.frequency.setValueAtTime(bellFreq, now)
    bellGain.gain.setValueAtTime(0.001, now)
    bellGain.gain.exponentialRampToValueAtTime(0.028, now + 0.04)
    bellGain.gain.exponentialRampToValueAtTime(0.0006, now + 0.95)
    bellOsc.connect(bellGain)
    bellGain.connect(ctx.destination)
    bellOsc.start(now)
    bellOsc.stop(now + 1.0)
  }
}

export const musicEngine = new EmotrapMusicEngine()

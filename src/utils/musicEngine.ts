const START_TIME_SECONDS = 21
const TARGET_VOLUME = 0.85
const FADE_IN_MS = 1800
const FADE_OUT_MS = 700
const END_FADE_WINDOW_SEC = 2.5

class TrackMusicEngine {
  private audio: HTMLAudioElement | null = null
  private playing = false
  private fadeRaf: number | null = null
  private initialized = false
  private fadingEnd = false

  private ensureAudio() {
    if (this.audio) return this.audio

    const audio = new Audio('./music.mp3')
    audio.preload = 'auto'

    audio.addEventListener('timeupdate', () => {
      if (!this.playing || !audio.duration || Number.isNaN(audio.duration)) return

      const remaining = audio.duration - audio.currentTime
      if (remaining <= END_FADE_WINDOW_SEC && !this.fadingEnd) {
        this.fadingEnd = true
        this.fadeTo(0, Math.max(400, remaining * 1000))
      }
    })

    audio.addEventListener('ended', () => {
      if (!this.playing) return
      this.fadingEnd = false
      audio.currentTime = START_TIME_SECONDS
      this.setVolumeSafe(0)
      void audio.play().then(() => {
        this.fadeTo(TARGET_VOLUME, FADE_IN_MS)
      })
    })

    this.audio = audio
    return audio
  }

  private setVolumeSafe(val: number) {
    if (!this.audio) return
    try {
      this.audio.volume = Math.max(0, Math.min(1, val))
    } catch {
      // Ignore on browsers where volume is read-only
    }
  }

  private cancelFade() {
    if (this.fadeRaf !== null) {
      cancelAnimationFrame(this.fadeRaf)
      this.fadeRaf = null
    }
  }

  private fadeTo(target: number, durationMs: number, onDone?: () => void) {
    const audio = this.audio
    if (!audio) return
    this.cancelFade()

    const startVol = audio.volume
    const startTime = performance.now()

    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(1, elapsed / durationMs)
      const eased = 1 - Math.pow(1 - progress, 2)
      this.setVolumeSafe(startVol + (target - startVol) * eased)

      if (progress < 1) {
        this.fadeRaf = requestAnimationFrame(tick)
      } else {
        this.fadeRaf = null
        onDone?.()
      }
    }

    this.fadeRaf = requestAnimationFrame(tick)
  }

  preload() {
    const audio = this.ensureAudio()
    if (audio.readyState === 0) {
      audio.load()
    }
  }

  start() {
    const audio = this.ensureAudio()
    if (this.playing) return

    this.playing = true
    this.fadingEnd = false
    this.setVolumeSafe(0)

    const seekAndFade = () => {
      if (!this.initialized || audio.currentTime < START_TIME_SECONDS) {
        audio.currentTime = START_TIME_SECONDS
        this.initialized = true
      }
      this.fadeTo(TARGET_VOLUME, FADE_IN_MS)
    }

    if (audio.readyState >= 1) {
      seekAndFade()
    } else {
      audio.addEventListener('loadedmetadata', seekAndFade, { once: true })
    }

    void audio.play().catch(() => {
      this.playing = false
    })
  }

  pause() {
    const audio = this.audio
    if (!audio || !this.playing) return

    this.playing = false
    this.fadeTo(0, FADE_OUT_MS, () => {
      if (!this.playing) {
        audio.pause()
      }
    })
  }

  isPlaying() {
    return this.playing
  }
}

export const musicEngine = new TrackMusicEngine()

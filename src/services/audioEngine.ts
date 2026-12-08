/**
 * Web Audio Playback, Procedural Lightning SFX & FFT Analyser Engine
 * Plays `/audio/ambient.mp3` through an AnalyserNode for real-time frequency reactivity,
 * plus synthesized electric lightning drag crackles and harmonic focus chimes.
 */

export interface FrequencyBands {
  readonly bass: number
  readonly mid: number
  readonly treble: number
  readonly overall: number
}

const ZERO_BANDS: FrequencyBands = { bass: 0, mid: 0, treble: 0, overall: 0 }
const DEFAULT_AUDIO_SRC = '/audio/ambient.mp3'

class AudioEngine {
  private ctx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private analyser: AnalyserNode | null = null
  private frequencyData: Uint8Array<ArrayBuffer> | null = null
  private reverbNode: ConvolverNode | null = null
  private noiseBuffer: AudioBuffer | null = null
  private audioEl: HTMLAudioElement | null = null
  private mediaSource: MediaElementAudioSourceNode | null = null
  private trackGain: GainNode | null = null
  private binCache: number[] = []
  private isPlaying = false

  private createImpulseResponse(ctx: AudioContext, duration = 2.0, decay = 2.5): AudioBuffer {
    const sampleRate = ctx.sampleRate
    const length = Math.floor(sampleRate * duration)
    const impulse = ctx.createBuffer(2, length, sampleRate)

    for (let channel = 0; channel < 2; channel += 1) {
      const channelData = impulse.getChannelData(channel)
      for (let i = 0; i < length; i += 1) {
        const envelope = Math.pow(1 - i / length, decay)
        channelData[i] = (Math.random() * 2 - 1) * envelope
      }
    }

    return impulse
  }

  private createNoiseBuffer(ctx: AudioContext, duration = 0.25): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * duration)
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < length; i += 1) {
      // Sparse high-voltage crackle impulses mixed with white noise
      const spike = Math.random() > 0.92 ? (Math.random() * 2 - 1) * 1.4 : (Math.random() * 2 - 1) * 0.55
      data[i] = spike
    }
    return buffer
  }

  private initContext(): void {
    if (this.ctx) return
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    this.ctx = new AudioContextClass()

    // Master Gain -> AnalyserNode -> Destination
    this.masterGain = this.ctx.createGain()
    this.masterGain.gain.setValueAtTime(0.85, this.ctx.currentTime)

    this.analyser = this.ctx.createAnalyser()
    this.analyser.fftSize = 256
    this.analyser.smoothingTimeConstant = 0.78
    this.frequencyData = new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount))

    this.reverbNode = this.ctx.createConvolver()
    this.reverbNode.buffer = this.createImpulseResponse(this.ctx)

    const reverbWet = this.ctx.createGain()
    reverbWet.gain.setValueAtTime(0.32, this.ctx.currentTime)
    this.reverbNode.connect(reverbWet)
    reverbWet.connect(this.masterGain)

    this.noiseBuffer = this.createNoiseBuffer(this.ctx)

    this.masterGain.connect(this.analyser)
    this.analyser.connect(this.ctx.destination)
  }

  private ensureAudioElement(): void {
    if (!this.ctx || !this.masterGain || this.audioEl) return

    const audio = new Audio(DEFAULT_AUDIO_SRC)
    audio.loop = true
    audio.preload = 'auto'
    audio.volume = 1

    const trackGain = this.ctx.createGain()
    trackGain.gain.setValueAtTime(1, this.ctx.currentTime)

    const source = this.ctx.createMediaElementSource(audio)
    source.connect(trackGain)
    trackGain.connect(this.masterGain)

    this.audioEl = audio
    this.mediaSource = source
    this.trackGain = trackGain
  }

  /**
   * Starts the default audio track routed through the FFT AnalyserNode.
   */
  public startAmbient(): void {
    if (this.isPlaying) return
    this.initContext()
    this.ensureAudioElement()

    if (!this.ctx || !this.audioEl || !this.trackGain) return

    this.isPlaying = true
    const ctx = this.ctx
    const audio = this.audioEl
    const trackGain = this.trackGain

    const beginPlayback = async (): Promise<void> => {
      try {
        if (ctx.state === 'suspended') {
          await ctx.resume()
        }
        const now = ctx.currentTime
        trackGain.gain.cancelScheduledValues(now)
        trackGain.gain.setValueAtTime(0.05, now)
        trackGain.gain.linearRampToValueAtTime(1.0, now + 0.4)
        await audio.play()
      } catch (err) {
        console.warn('[AudioEngine] Unable to start playback:', err)
        this.isPlaying = false
      }
    }

    void beginPlayback()
  }

  /**
   * Pauses the audio track with a smooth fade-out.
   */
  public stopAmbient(): void {
    if (!this.isPlaying || !this.ctx || !this.trackGain || !this.audioEl) return
    this.isPlaying = false

    const now = this.ctx.currentTime
    const audio = this.audioEl
    this.trackGain.gain.cancelScheduledValues(now)
    this.trackGain.gain.setValueAtTime(this.trackGain.gain.value, now)
    this.trackGain.gain.linearRampToValueAtTime(0.0, now + 0.3)

    setTimeout(() => {
      if (!this.isPlaying && this.mediaSource) {
        audio.pause()
      }
    }, 340)
  }

  /**
   * Returns normalized 0..1 bass, mid, treble, and overall energy from AnalyserNode.
   */
  public getFrequencyBands(): FrequencyBands {
    if (!this.isPlaying || !this.analyser || !this.frequencyData) {
      return ZERO_BANDS
    }

    this.analyser.getByteFrequencyData(this.frequencyData)
    const len = this.frequencyData.length
    if (len === 0) return ZERO_BANDS

    const bassEnd = Math.max(1, Math.floor(len * 0.12))
    const midEnd = Math.max(bassEnd + 1, Math.floor(len * 0.48))

    let bassSum = 0
    let midSum = 0
    let trebleSum = 0

    for (let i = 0; i < len; i += 1) {
      const value = this.frequencyData[i] ?? 0
      if (i < bassEnd) {
        bassSum += value
      } else if (i < midEnd) {
        midSum += value
      } else {
        trebleSum += value
      }
    }

    const bass = bassSum / (bassEnd * 255)
    const mid = midSum / ((midEnd - bassEnd) * 255)
    const treble = trebleSum / (Math.max(1, len - midEnd) * 255)
    const overall = bass * 0.45 + mid * 0.35 + treble * 0.2

    return { bass, mid, treble, overall }
  }

  /**
   * Returns `count` normalized 0..1 frequency bins spanning low bass to highs,
   * matching how individual 3D items react in WXPBGa.
   */
  public getFrequencyBins(count: number): readonly number[] {
    if (this.binCache.length !== count) {
      this.binCache = new Array<number>(count).fill(0)
    }

    if (!this.isPlaying || !this.analyser || !this.frequencyData) {
      for (let i = 0; i < count; i += 1) {
        this.binCache[i] = 0
      }
      return this.binCache
    }

    this.analyser.getByteFrequencyData(this.frequencyData)
    const usableBins = Math.max(count, Math.floor(this.frequencyData.length * 0.65))
    const stride = usableBins / count

    for (let i = 0; i < count; i += 1) {
      const binIndex = Math.min(
        this.frequencyData.length - 1,
        Math.floor(i * stride)
      )
      this.binCache[i] = (this.frequencyData[binIndex] ?? 0) / 255
    }

    return this.binCache
  }

  /**
   * Plays a crisp UI micro-click / feedback blip.
   */
  public playClick(pitch = 880): void {
    this.initContext()
    if (!this.ctx || !this.masterGain) return

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }

    const now = this.ctx.currentTime + 0.005
    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(pitch, now)
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.5, now + 0.055)

    gain.gain.setValueAtTime(0.24, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06)

    osc.connect(gain)
    gain.connect(this.masterGain)

    osc.start(now)
    osc.stop(now + 0.07)
  }

  /**
   * Plays a soft pentatonic harmonic tick when hovering a sphere frame.
   */
  public playHoverTick(index: number): void {
    if (!this.isPlaying || !this.ctx || !this.masterGain || this.ctx.state !== 'running') return

    const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5]
    const freq = scale[Math.abs(index) % scale.length] ?? 523.25
    const now = this.ctx.currentTime + 0.005

    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, now)

    gain.gain.setValueAtTime(0.14, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12)

    osc.connect(gain)
    gain.connect(this.masterGain)
    if (this.reverbNode) gain.connect(this.reverbNode)

    osc.start(now)
    osc.stop(now + 0.13)
  }

  /**
   * Plays an electric lightning crackle + subtle thunder sub-thump when dragging sphere cards.
   */
  public playLightningDrag(speed: number): void {
    if (!this.isPlaying) return
    this.initContext()
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }

    const now = this.ctx.currentTime + 0.005
    const intensity = Math.min(1, Math.max(0.2, speed / 32))

    // 1. High-voltage electric arc crackle (bandpass-swept noise burst)
    const noise = this.ctx.createBufferSource()
    noise.buffer = this.noiseBuffer

    const bandpass = this.ctx.createBiquadFilter()
    bandpass.type = 'bandpass'
    bandpass.Q.setValueAtTime(3.2, now)
    bandpass.frequency.setValueAtTime(3600 + intensity * 2600, now)
    bandpass.frequency.exponentialRampToValueAtTime(850, now + 0.12)

    const crackGain = this.ctx.createGain()
    crackGain.gain.setValueAtTime(0.35 + intensity * 0.25, now)
    crackGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14)

    noise.connect(bandpass)
    bandpass.connect(crackGain)
    crackGain.connect(this.masterGain)
    if (this.reverbNode) crackGain.connect(this.reverbNode)

    noise.start(now, Math.random() * 0.08, 0.15)

    // 2. Subtle low thunder snap
    const sub = this.ctx.createOscillator()
    const subGain = this.ctx.createGain()
    sub.type = 'sawtooth'
    sub.frequency.setValueAtTime(115, now)
    sub.frequency.exponentialRampToValueAtTime(38, now + 0.12)

    subGain.gain.setValueAtTime(0.18 * intensity, now)
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12)

    sub.connect(subGain)
    subGain.connect(this.masterGain)

    sub.start(now)
    sub.stop(now + 0.13)
  }

  /**
   * Plays a warm harmonic two-note chime through reverb when selecting a sphere frame.
   */
  public playFocusChime(index: number): void {
    if (!this.isPlaying) return
    this.initContext()
    if (!this.ctx || !this.masterGain) return

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }

    const scale = [392.0, 440.0, 523.25, 587.33, 659.25, 783.99]
    const baseFreq = scale[Math.abs(index) % scale.length] ?? 440.0
    const now = this.ctx.currentTime + 0.005

    ;[baseFreq, baseFreq * 1.5].forEach((freq, step) => {
      if (!this.ctx || !this.masterGain) return
      const startAt = now + step * 0.05
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()

      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, startAt)

      gain.gain.setValueAtTime(0.0001, startAt)
      gain.gain.linearRampToValueAtTime(0.2, startAt + 0.015)
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.34)

      osc.connect(gain)
      gain.connect(this.masterGain)
      if (this.reverbNode) gain.connect(this.reverbNode)

      osc.start(startAt)
      osc.stop(startAt + 0.36)
    })
  }

  public getIsPlaying(): boolean {
    return this.isPlaying
  }
}

export const audioEngine = new AudioEngine()

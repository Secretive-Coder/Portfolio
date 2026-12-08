/**
 * Procedural Web Audio Ambient Soundscape & UI Micro-sound Engine
 * Zero external asset dependencies, 100% synthesized in-browser with smooth gain envelopes.
 */

class AudioEngine {
  private ctx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private ambientGain: GainNode | null = null
  private oscillators: OscillatorNode[] = []
  private lfo: OscillatorNode | null = null
  private isPlaying = false

  private initContext(): void {
    if (this.ctx) return
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    this.ctx = new AudioContextClass()

    // Master Gain & Limiter
    this.masterGain = this.ctx.createGain()
    this.masterGain.gain.setValueAtTime(0.45, this.ctx.currentTime)
    this.masterGain.connect(this.ctx.destination)
  }

  /**
   * Starts the procedural ambient harmonic soundscape
   */
  public startAmbient(): void {
    if (this.isPlaying) return
    this.initContext()

    if (!this.ctx || !this.masterGain) return

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }

    this.isPlaying = true

    // Lowpass filter for smooth warmth
    const filter = this.ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(420, this.ctx.currentTime)
    filter.Q.setValueAtTime(2, this.ctx.currentTime)
    filter.connect(this.masterGain)

    // Ambient gain node for smooth fade-in/out
    this.ambientGain = this.ctx.createGain()
    this.ambientGain.gain.setValueAtTime(0.0001, this.ctx.currentTime)
    this.ambientGain.gain.exponentialRampToValueAtTime(0.22, this.ctx.currentTime + 0.8)
    this.ambientGain.connect(filter)

    // Harmonic Frequencies: C2 (65.41Hz), G2 (98.0Hz), C3 (130.81Hz), E3 (164.81Hz)
    const chords = [65.41, 98.0, 130.81, 164.81]

    this.oscillators = chords.map((freq, idx) => {
      if (!this.ctx || !this.ambientGain) return null as unknown as OscillatorNode

      const osc = this.ctx.createOscillator()
      osc.type = idx === 2 ? 'triangle' : 'sine'
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime)

      // Slight detune for analog warmth
      osc.detune.setValueAtTime((idx - 1.5) * 4, this.ctx.currentTime)

      const oscGain = this.ctx.createGain()
      oscGain.gain.setValueAtTime(idx === 0 ? 0.4 : idx === 1 ? 0.25 : 0.15, this.ctx.currentTime)
      osc.connect(oscGain)
      oscGain.connect(this.ambientGain)

      osc.start()
      return osc
    }).filter(Boolean)

    // Subtle LFO modulation on filter frequency
    this.lfo = this.ctx.createOscillator()
    const lfoGain = this.ctx.createGain()
    this.lfo.frequency.setValueAtTime(0.12, this.ctx.currentTime) // 0.12Hz slow breathing cycle
    lfoGain.gain.setValueAtTime(80, this.ctx.currentTime)
    this.lfo.connect(lfoGain)
    lfoGain.connect(filter.frequency)
    this.lfo.start()
  }

  /**
   * Stops the ambient soundscape with smooth fade-out
   */
  public stopAmbient(): void {
    if (!this.isPlaying || !this.ctx || !this.ambientGain) return
    this.isPlaying = false

    const now = this.ctx.currentTime
    this.ambientGain.gain.setValueAtTime(Math.max(this.ambientGain.gain.value, 0.0001), now)
    this.ambientGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5)

    setTimeout(() => {
      this.oscillators.forEach((osc) => {
        try {
          osc.stop()
          osc.disconnect()
        } catch {
          // Ignore if already stopped
        }
      })
      this.oscillators = []

      if (this.lfo) {
        try {
          this.lfo.stop()
          this.lfo.disconnect()
        } catch {
          // Ignore
        }
        this.lfo = null
      }
    }, 550)
  }

  /**
   * Plays a subtle UI micro-click / feedback blip
   */
  public playClick(pitch = 880): void {
    this.initContext()
    if (!this.ctx || !this.masterGain) return

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }

    const now = this.ctx.currentTime
    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(pitch, now)
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.5, now + 0.05)

    gain.gain.setValueAtTime(0.28, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06)

    osc.connect(gain)
    gain.connect(this.masterGain)

    osc.start(now)
    osc.stop(now + 0.07)
  }

  public getIsPlaying(): boolean {
    return this.isPlaying
  }

  /**
   * Plays a soft pentatonic harmonic tick when hovering a sphere frame.
   * Only fires once the AudioContext is unlocked by a prior user gesture.
   */
  public playHoverTick(index: number): void {
    if (!this.ctx || !this.masterGain || this.ctx.state !== 'running') return

    const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5]
    const freq = scale[Math.abs(index) % scale.length] ?? 523.25
    const now = this.ctx.currentTime

    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, now)

    gain.gain.setValueAtTime(0.18, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09)

    osc.connect(gain)
    gain.connect(this.masterGain)

    osc.start(now)
    osc.stop(now + 0.1)
  }

  /**
   * Plays a subtle kinetic ratchet tick while dragging the 3D sphere.
   */
  public playSphereTick(speed: number): void {
    this.initContext()
    if (!this.ctx || !this.masterGain) return

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }

    const now = this.ctx.currentTime + 0.005
    const clampedSpeed = Math.min(1, Math.max(0.1, speed / 35))
    const freq = 240 + clampedSpeed * 280

    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()

    osc.type = 'triangle'
    osc.frequency.setValueAtTime(freq, now)
    osc.frequency.exponentialRampToValueAtTime(freq * 0.7, now + 0.05)

    gain.gain.setValueAtTime(0.18 + clampedSpeed * 0.16, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055)

    osc.connect(gain)
    gain.connect(this.masterGain)

    osc.start(now)
    osc.stop(now + 0.06)
  }

  /**
   * Plays a warm harmonic two-note chime when selecting a sphere frame.
   */
  public playFocusChime(index: number): void {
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
      gain.gain.linearRampToValueAtTime(0.26, startAt + 0.015)
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.3)

      osc.connect(gain)
      gain.connect(this.masterGain)

      osc.start(startAt)
      osc.stop(startAt + 0.32)
    })
  }
}

export const audioEngine = new AudioEngine()

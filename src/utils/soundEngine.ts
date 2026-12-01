// Offline Web Audio API sound effects & gentle romantic music-box BGM

class SoundEngine {
  private ctx: AudioContext | null = null;
  private soundEnabled = true;
  private musicEnabled = false;
  private volume = 0.6;
  private musicInterval: number | null = null;
  private musicStep = 0;

  // Romantic waltz / music-box melody in C major / A minor (frequencies in Hz)
  private readonly melodyNotes = [
    523.25, 659.25, 783.99, 659.25, // C5 E5 G5 E5
    587.33, 698.46, 880.0, 698.46,  // D5 F5 A5 F5
    493.88, 587.33, 783.99, 587.33, // B4 D5 G5 D5
    523.25, 659.25, 783.99, 1046.5, // C5 E5 G5 C6
    440.0, 523.25, 659.25, 523.25,  // A4 C5 E5 C5
    349.23, 440.0, 523.25, 698.46,  // F4 A4 C5 F5
    392.0, 493.88, 587.33, 783.99,  // G4 B4 D5 G5
    523.25, 659.25, 523.25, 0,      // C5 E5 C5 rest
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public configure(soundEnabled: boolean, musicEnabled: boolean, volume: number) {
    this.soundEnabled = soundEnabled;
    this.volume = Math.max(0, Math.min(1, volume));

    if (musicEnabled !== this.musicEnabled) {
      this.musicEnabled = musicEnabled;
      if (musicEnabled) {
        this.startMusic();
      } else {
        this.stopMusic();
      }
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    gainScale = 0.25,
    delay = 0,
    freqEnd?: number
  ) {
    if (!this.soundEnabled || this.volume <= 0) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (freqEnd !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
    }

    const peak = Math.max(0.001, this.volume * gainScale);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playClick() {
    this.playTone(620, 0.07, 'sine', 0.16, 0, 740);
  }

  public playDiceTick() {
    const base = 320 + Math.random() * 240;
    this.playTone(base, 0.045, 'triangle', 0.14);
  }

  public playDiceLand() {
    this.playTone(523.25, 0.12, 'triangle', 0.22, 0);
    this.playTone(659.25, 0.16, 'sine', 0.22, 0.07);
  }

  public playStep(stepIndex = 0) {
    const notes = [440, 493.88, 523.25, 587.33, 659.25, 698.46];
    const freq = notes[stepIndex % notes.length];
    this.playTone(freq, 0.11, 'sine', 0.2, 0, freq * 1.12);
  }

  public playLadder() {
    const arp = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5];
    arp.forEach((f, i) => {
      this.playTone(f, 0.18, 'triangle', 0.22, i * 0.075);
    });
  }

  public playSnake() {
    this.playTone(620, 0.22, 'sawtooth', 0.12, 0, 380);
    this.playTone(380, 0.26, 'triangle', 0.16, 0.16, 210);
    this.playTone(210, 0.28, 'sine', 0.18, 0.34, 150);
  }

  public playCardOpen() {
    this.playTone(587.33, 0.14, 'sine', 0.18, 0);
    this.playTone(880, 0.22, 'triangle', 0.2, 0.08);
  }

  public playSpecial() {
    const chime = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    chime.forEach((f, i) => {
      this.playTone(f, 0.25, 'sine', 0.2, i * 0.06);
    });
  }

  public playSuccess() {
    this.playTone(523.25, 0.13, 'sine', 0.2, 0);
    this.playTone(659.25, 0.13, 'sine', 0.2, 0.09);
    this.playTone(783.99, 0.22, 'triangle', 0.24, 0.18);
  }

  public playSkip() {
    this.playTone(420, 0.12, 'sine', 0.14, 0, 320);
  }

  public playBounceBack() {
    this.playTone(360, 0.14, 'triangle', 0.18, 0, 290);
    this.playTone(290, 0.16, 'triangle', 0.16, 0.12, 240);
  }

  public playVictory() {
    const fanfare = [
      { f: 523.25, d: 0.16, t: 0 },
      { f: 659.25, d: 0.16, t: 0.12 },
      { f: 783.99, d: 0.16, t: 0.24 },
      { f: 1046.5, d: 0.36, t: 0.36 },
      { f: 783.99, d: 0.15, t: 0.62 },
      { f: 1046.5, d: 0.55, t: 0.76 },
    ];
    fanfare.forEach((n) => {
      this.playTone(n.f, n.d, 'triangle', 0.26, n.t);
      this.playTone(n.f / 2, n.d, 'sine', 0.14, n.t);
    });
  }

  public startMusic() {
    if (this.musicInterval !== null || typeof window === 'undefined') return;
    this.ensureContext();

    this.musicInterval = window.setInterval(() => {
      if (!this.musicEnabled || this.volume <= 0) return;
      const ctx = this.ensureContext();
      if (!ctx) return;

      const note = this.melodyNotes[this.musicStep % this.melodyNotes.length];
      this.musicStep++;

      if (note > 0) {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(note, now);

        const level = Math.max(0.001, this.volume * 0.065);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(level, now + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.52);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.55);
      }
    }, 520);
  }

  public stopMusic() {
    if (this.musicInterval !== null) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
  }
}

export const soundEngine = new SoundEngine();

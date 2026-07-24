// Procedural ambient birthday music synth using Web Audio API

export class ProceduralAudioPlayer {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private timer: NodeJS.Timeout | null = null;
  private currentNoteIndex: number = 0;

  // Happy Birthday soft melody frequencies in Hz
  private melody = [
    { note: 261.63, duration: 0.4 }, // C4
    { note: 261.63, duration: 0.4 }, // C4
    { note: 293.66, duration: 0.8 }, // D4
    { note: 261.63, duration: 0.8 }, // C4
    { note: 349.23, duration: 0.8 }, // F4
    { note: 329.63, duration: 1.2 }, // E4

    { note: 261.63, duration: 0.4 }, // C4
    { note: 261.63, duration: 0.4 }, // C4
    { note: 293.66, duration: 0.8 }, // D4
    { note: 261.63, duration: 0.8 }, // C4
    { note: 392.00, duration: 0.8 }, // G4
    { note: 349.23, duration: 1.2 }, // F4

    { note: 261.63, duration: 0.4 }, // C4
    { note: 261.63, duration: 0.4 }, // C4
    { note: 523.25, duration: 0.8 }, // C5
    { note: 440.00, duration: 0.8 }, // A4
    { note: 349.23, duration: 0.8 }, // F4
    { note: 329.63, duration: 0.8 }, // E4
    { note: 293.66, duration: 1.2 }, // D4

    { note: 466.16, duration: 0.4 }, // Bb4
    { note: 466.16, duration: 0.4 }, // Bb4
    { note: 440.00, duration: 0.8 }, // A4
    { note: 349.23, duration: 0.8 }, // F4
    { note: 392.00, duration: 0.8 }, // G4
    { note: 349.23, duration: 1.4 }, // F4
  ];

  public start() {
    if (this.isPlaying) return;
    if (typeof window === "undefined") return;

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!this.ctx && AudioCtx) {
      this.ctx = new AudioCtx();
    }

    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }

    this.isPlaying = true;
    this.scheduleNextNote();
  }

  private scheduleNextNote() {
    if (!this.isPlaying || !this.ctx) return;

    const current = this.melody[this.currentNoteIndex];
    const duration = current.duration;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      // Warm soft sine synth
      osc.type = "sine";
      osc.frequency.setValueAtTime(current.note, this.ctx.currentTime);

      gain.gain.setValueAtTime(0, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.04, this.ctx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration * 0.95);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(this.ctx.currentTime);
      osc.stop(this.ctx.currentTime + duration);
    } catch {
      // Ignore
    }

    this.currentNoteIndex = (this.currentNoteIndex + 1) % this.melody.length;
    this.timer = setTimeout(() => {
      this.scheduleNextNote();
    }, duration * 900);
  }

  public stop() {
    this.isPlaying = false;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }
}

export const proceduralAudio = new ProceduralAudioPlayer();

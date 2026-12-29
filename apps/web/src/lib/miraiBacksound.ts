/**
 * Pure Web Audio API Japanese Orgel / Music-Box Instrumental ("Mirai — Original Orgel")
 * Copyright-free original synthesis with warm bell-like harmonics, soft pad, and smooth fade-in/out.
 */

interface MelodyNote {
  /** Frequency in Hz (0 = rest) */
  freq: number;
  /** Duration in beats */
  beats: number;
  /** Optional warm bass/harmony note in Hz */
  bass?: number;
}

// Gentle 72 BPM uplifting Japanese spring ballad progression (Fmaj7 -> G6 -> Em7 -> Am -> Dm7 -> G7 -> C)
const MIRAI_MELODY: readonly MelodyNote[] = [
  // Bar 1 (Fmaj7)
  { freq: 659.25, beats: 1, bass: 174.61 }, // E5
  { freq: 698.46, beats: 1 },               // F5
  { freq: 783.99, beats: 1.5 },             // G5
  { freq: 659.25, beats: 0.5 },             // E5
  // Bar 2 (G6)
  { freq: 587.33, beats: 1.5, bass: 196.0 }, // D5
  { freq: 659.25, beats: 0.5 },             // E5
  { freq: 587.33, beats: 2 },               // D5
  // Bar 3 (Em7)
  { freq: 523.25, beats: 1, bass: 164.81 }, // C5
  { freq: 587.33, beats: 1 },               // D5
  { freq: 659.25, beats: 1.5 },             // E5
  { freq: 523.25, beats: 0.5 },             // C5
  // Bar 4 (Am7)
  { freq: 440.0, beats: 2, bass: 220.0 },   // A4
  { freq: 0, beats: 1 },
  { freq: 523.25, beats: 1 },               // C5
  // Bar 5 (Dm7)
  { freq: 587.33, beats: 1, bass: 146.83 }, // D5
  { freq: 659.25, beats: 1 },               // E5
  { freq: 698.46, beats: 1.5 },             // F5
  { freq: 659.25, beats: 0.5 },             // E5
  // Bar 6 (G7)
  { freq: 587.33, beats: 1, bass: 196.0 },  // D5
  { freq: 523.25, beats: 1 },               // C5
  { freq: 587.33, beats: 2 },               // D5
  // Bar 7 (Fmaj7 -> G)
  { freq: 659.25, beats: 1, bass: 174.61 }, // E5
  { freq: 783.99, beats: 1 },               // G5
  { freq: 880.0, beats: 1.5, bass: 196.0 }, // A5
  { freq: 783.99, beats: 0.5 },             // G5
  // Bar 8 (C)
  { freq: 523.25, beats: 3, bass: 130.81 }, // C5
  { freq: 0, beats: 1 },
];

const BEAT_SEC = 60 / 76; // 76 BPM (~0.789s per beat)

class MiraiBacksoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private playing = false;
  private noteIndex = 0;
  private nextNoteTime = 0;

  isPlaying(): boolean {
    return this.playing;
  }

  start(): boolean {
    if (typeof window === "undefined") return false;
    if (this.playing) return true;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    try {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.24, ctx.currentTime + 0.6);
      master.connect(ctx.destination);

      this.ctx = ctx;
      this.masterGain = master;
      this.playing = true;
      this.noteIndex = 0;
      this.nextNoteTime = ctx.currentTime + 0.08;

      this.scheduleAhead();
      this.timerId = window.setInterval(() => this.scheduleAhead(), 180);
      return true;
    } catch {
      this.stop();
      return false;
    }
  }

  stop(): void {
    this.playing = false;
    if (this.timerId !== null && typeof window !== "undefined") {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    const ctx = this.ctx;
    const master = this.masterGain;
    this.ctx = null;
    this.masterGain = null;

    if (ctx && master) {
      try {
        const now = ctx.currentTime;
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), now);
        master.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
        window.setTimeout(() => {
          void ctx.close().catch(() => {});
        }, 300);
      } catch {
        void ctx.close().catch(() => {});
      }
    }
  }

  private scheduleAhead(): void {
    if (!this.playing || !this.ctx || !this.masterGain) return;
    while (this.nextNoteTime < this.ctx.currentTime + 0.6) {
      const note = MIRAI_MELODY[this.noteIndex % MIRAI_MELODY.length];
      const durSec = note.beats * BEAT_SEC;

      if (note.freq > 0) {
        this.triggerOrgelNote(note.freq, this.nextNoteTime, Math.min(2.1, durSec * 1.35));
      }
      if (note.bass && note.bass > 0) {
        this.triggerWarmPad(note.bass, this.nextNoteTime, durSec * 2.2);
      }

      this.nextNoteTime += durSec;
      this.noteIndex = (this.noteIndex + 1) % MIRAI_MELODY.length;
    }
  }

  private triggerOrgelNote(freq: number, startTime: number, duration: number): void {
    if (!this.ctx || !this.masterGain) return;

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const overtoneGain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, startTime);

    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(freq * 2, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(0.32, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    overtoneGain.gain.setValueAtTime(0.0001, startTime);
    overtoneGain.gain.exponentialRampToValueAtTime(0.08, startTime + 0.01);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.45);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(this.masterGain);

    osc.start(startTime);
    overtone.start(startTime);
    osc.stop(startTime + duration + 0.04);
    overtone.stop(startTime + duration + 0.04);
  }

  private triggerWarmPad(freq: number, startTime: number, duration: number): void {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(0.16, startTime + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.04);
  }
}

export const miraiBacksound = new MiraiBacksoundEngine();

// Subtle, opt-in Web Audio synthesizer for tactile cybernetic UI feedback.
// Disabled by default until toggled ON by the visitor.

class CyberAudioEngine {
  private ctx: AudioContext | null = null;
  public enabled = false;

  private ensureContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public playTone(freq = 660, duration = 0.055, type: OscillatorType = 'sine', gainPeak = 0.03) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.18, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  public click() {
    this.playTone(720, 0.045, 'triangle', 0.028);
  }

  public openModal() {
    this.playTone(440, 0.07, 'sine', 0.032);
    setTimeout(() => this.playTone(660, 0.08, 'sine', 0.026), 45);
  }

  public pulse() {
    this.playTone(540, 0.035, 'sine', 0.02);
  }
}

export const soundFx = new CyberAudioEngine();

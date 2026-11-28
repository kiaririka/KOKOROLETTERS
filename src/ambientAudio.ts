/**
 * Gentle procedural Web Audio API ambient soundscapes for Kokoro Letters.
 * Works 100% offline/client-side with zero external MP3 dependencies.
 */

export type AmbientBiome = "none" | "wind" | "river" | "ocean";

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private stopNodes: Array<() => void> = [];
  private activeBiome: AmbientBiome = "none";

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private createPinkNoiseBuffer(ctx: AudioContext, seconds: number = 4): AudioBuffer {
    const length = ctx.sampleRate * seconds;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const output = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.06;
      b6 = white * 0.115926;
    }
    return buffer;
  }

  public stop() {
    for (const fn of this.stopNodes) {
      try {
        fn();
      } catch {
        // ignore cleanup errors
      }
    }
    this.stopNodes = [];
    if (this.masterGain && this.ctx) {
      try {
        this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08);
      } catch {
        // ignore
      }
    }
    this.activeBiome = "none";
  }

  public play(biome: AmbientBiome) {
    if (biome === "none") {
      this.stop();
      return;
    }
    if (this.activeBiome === biome && this.stopNodes.length > 0) {
      return;
    }

    this.stop();
    const ctx = this.ensureContext();
    if (!ctx) return;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0.45, ctx.currentTime + 0.6);
    master.connect(ctx.destination);
    this.masterGain = master;

    const noiseBuffer = this.createPinkNoiseBuffer(ctx, 5);
    const source = ctx.createBufferSource();
    source.buffer = noiseBuffer;
    source.loop = true;

    if (biome === "wind") {
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 340;
      filter.Q.value = 1.4;

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.08;
      lfoGain.gain.value = 130;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      const envGain = ctx.createGain();
      envGain.gain.value = 0.42;

      source.connect(filter);
      filter.connect(envGain);
      envGain.connect(master);

      source.start();
      lfo.start();
      this.stopNodes.push(() => source.stop(), () => lfo.stop(), () => master.disconnect());
    } else if (biome === "river") {
      const lowFilter = ctx.createBiquadFilter();
      lowFilter.type = "bandpass";
      lowFilter.frequency.value = 620;
      lowFilter.Q.value = 0.7;

      const highFilter = ctx.createBiquadFilter();
      highFilter.type = "highpass";
      highFilter.frequency.value = 1400;

      const highGain = ctx.createGain();
      highGain.gain.value = 0.14;

      const rippleLfo = ctx.createOscillator();
      const rippleGain = ctx.createGain();
      rippleLfo.frequency.value = 0.25;
      rippleGain.gain.value = 0.08;
      rippleLfo.connect(rippleGain);
      rippleGain.connect(highGain.gain);

      source.connect(lowFilter);
      lowFilter.connect(master);
      source.connect(highFilter);
      highFilter.connect(highGain);
      highGain.connect(master);

      source.start();
      rippleLfo.start();
      this.stopNodes.push(() => source.stop(), () => rippleLfo.stop(), () => master.disconnect());
    } else if (biome === "ocean") {
      const lowpass = ctx.createBiquadFilter();
      lowpass.type = "lowpass";
      lowpass.frequency.value = 360;
      lowpass.Q.value = 0.8;

      const waveGain = ctx.createGain();
      waveGain.gain.value = 0.38;

      const surfLfo = ctx.createOscillator();
      const surfDepth = ctx.createGain();
      surfLfo.frequency.value = 0.11; // ~9-second tide swell
      surfDepth.gain.value = 210;
      surfLfo.connect(surfDepth);
      surfDepth.connect(lowpass.frequency);

      const ampDepth = ctx.createGain();
      ampDepth.gain.value = 0.22;
      surfLfo.connect(ampDepth);
      ampDepth.connect(waveGain.gain);

      source.connect(lowpass);
      lowpass.connect(waveGain);
      waveGain.connect(master);

      source.start();
      surfLfo.start();
      this.stopNodes.push(() => source.stop(), () => surfLfo.stop(), () => master.disconnect());
    }

    this.activeBiome = biome;
  }
}

export const ambientAudio = new AmbientAudioEngine();

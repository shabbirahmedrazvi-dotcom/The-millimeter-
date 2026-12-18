export type VrSoundscapeMode = 'off' | 'showroom' | 'factory';

// Generative acoustic lounge progressions (C4/A3/F3/G3 warm extensions)
const SHOWROOM_CHORDS: number[][] = [
  [261.63, 329.63, 392.0, 493.88, 587.33], // Cmaj9
  [220.0, 261.63, 329.63, 392.0, 493.88], // Am9
  [174.61, 220.0, 261.63, 329.63, 392.0], // Fmaj9
  [196.0, 246.94, 293.66, 329.63, 440.0], // G6/9
];

function createPinkNoiseBuffer(ctx: AudioContext, seconds = 3): AudioBuffer {
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  let b3 = 0;
  let b4 = 0;
  let b5 = 0;
  let b6 = 0;

  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.969 * b2 + white * 0.153852;
    b3 = 0.8665 * b3 + white * 0.3104856;
    b4 = 0.55 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.016898;
    const pink = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.08;
    b6 = white * 0.115926;
    data[i] = Math.max(-0.9, Math.min(0.9, pink));
  }
  return buffer;
}

export class VrAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private mode: VrSoundscapeMode = 'off';
  private volume = 0.6;
  private stopLayer: (() => void) | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private fadeTimer: number | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
      this.noiseBuffer = createPinkNoiseBuffer(this.ctx, 3);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public getMode(): VrSoundscapeMode {
    return this.mode;
  }

  public getVolume(): number {
    return this.volume;
  }

  public setVolume(nextVol: number): void {
    this.volume = Math.max(0, Math.min(1, nextVol));
    if (this.ctx && this.masterGain && this.mode !== 'off') {
      const target = Math.max(0.0001, this.volume * 0.45);
      this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.06);
    }
  }

  public setMode(nextMode: VrSoundscapeMode): void {
    if (this.fadeTimer !== null) {
      window.clearTimeout(this.fadeTimer);
      this.fadeTimer = null;
    }

    if (nextMode === 'off') {
      this.mode = 'off';
      if (this.ctx && this.masterGain) {
        this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.06);
      }
      const prevStop = this.stopLayer;
      this.stopLayer = null;
      if (prevStop) {
        this.fadeTimer = window.setTimeout(() => {
          prevStop();
          this.fadeTimer = null;
        }, 220);
      }
      return;
    }

    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    // Tear down any previous layer before starting the new soundscape
    if (this.stopLayer) {
      this.stopLayer();
      this.stopLayer = null;
    }

    this.mode = nextMode;
    this.masterGain.gain.setTargetAtTime(
      Math.max(0.0001, this.volume * 0.45),
      ctx.currentTime,
      0.18
    );

    if (nextMode === 'showroom') {
      this.stopLayer = this.startShowroomAcoustic(ctx, this.masterGain);
    } else {
      this.stopLayer = this.startFactoryMachinery(ctx, this.masterGain);
    }
  }

  private startShowroomAcoustic(
    ctx: AudioContext,
    dest: AudioNode
  ): () => void {
    const layerGain = ctx.createGain();
    layerGain.gain.setValueAtTime(0.001, ctx.currentTime);
    layerGain.gain.linearRampToValueAtTime(1.0, ctx.currentTime + 0.4);

    // Warm acoustic room-air tone
    const warmFilter = ctx.createBiquadFilter();
    warmFilter.type = 'lowpass';
    warmFilter.frequency.setValueAtTime(920, ctx.currentTime);
    warmFilter.Q.setValueAtTime(0.6, ctx.currentTime);

    // Gentle architectural delay tail
    const delay = ctx.createDelay(1.0);
    delay.delayTime.setValueAtTime(0.32, ctx.currentTime);
    const delayFeedback = ctx.createGain();
    delayFeedback.gain.setValueAtTime(0.24, ctx.currentTime);
    const delayFilter = ctx.createBiquadFilter();
    delayFilter.type = 'lowpass';
    delayFilter.frequency.setValueAtTime(700, ctx.currentTime);

    warmFilter.connect(layerGain);
    warmFilter.connect(delay);
    delay.connect(delayFilter);
    delayFilter.connect(delayFeedback);
    delayFeedback.connect(delay);
    delayFilter.connect(layerGain);
    layerGain.connect(dest);

    // Subtle showroom HVAC / room warmth floor
    const roomAirSrc = ctx.createBufferSource();
    roomAirSrc.buffer = this.noiseBuffer!;
    roomAirSrc.loop = true;
    const roomAirFilter = ctx.createBiquadFilter();
    roomAirFilter.type = 'lowpass';
    roomAirFilter.frequency.setValueAtTime(240, ctx.currentTime);
    const roomAirGain = ctx.createGain();
    roomAirGain.gain.setValueAtTime(0.06, ctx.currentTime);
    roomAirSrc.connect(roomAirFilter);
    roomAirFilter.connect(roomAirGain);
    roomAirGain.connect(layerGain);
    roomAirSrc.start();

    let chordIndex = 0;
    const activeOscs = new Set<OscillatorNode>();

    const triggerChord = () => {
      if (!this.ctx || this.mode !== 'showroom') return;
      const chord = SHOWROOM_CHORDS[chordIndex % SHOWROOM_CHORDS.length];
      chordIndex += 1;
      const baseTime = ctx.currentTime + 0.05;

      chord.forEach((freq, idx) => {
        const startAt = baseTime + idx * 0.24;
        const duration = 3.8;

        const osc = ctx.createOscillator();
        const overtone = ctx.createOscillator();
        const noteGain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, startAt);

        overtone.type = 'triangle';
        overtone.frequency.setValueAtTime(freq * 2, startAt);

        const overtoneGain = ctx.createGain();
        overtoneGain.gain.setValueAtTime(0.06, startAt);

        noteGain.gain.setValueAtTime(0.0001, startAt);
        noteGain.gain.linearRampToValueAtTime(0.11 - idx * 0.012, startAt + 0.38);
        noteGain.gain.exponentialRampToValueAtTime(0.0008, startAt + duration);

        osc.connect(noteGain);
        overtone.connect(overtoneGain);
        overtoneGain.connect(noteGain);
        noteGain.connect(warmFilter);

        activeOscs.add(osc);
        activeOscs.add(overtone);
        osc.onended = () => activeOscs.delete(osc);
        overtone.onended = () => activeOscs.delete(overtone);

        osc.start(startAt);
        overtone.start(startAt);
        osc.stop(startAt + duration + 0.08);
        overtone.stop(startAt + duration + 0.08);
      });
    };

    triggerChord();
    const intervalId = window.setInterval(triggerChord, 4400);

    return () => {
      window.clearInterval(intervalId);
      try {
        roomAirSrc.stop();
      } catch {
        // Ignore already-stopped source
      }
      activeOscs.forEach((o) => {
        try {
          o.stop();
        } catch {
          // Ignore already-stopped oscillator
        }
      });
      activeOscs.clear();
      layerGain.disconnect();
    };
  }

  private startFactoryMachinery(
    ctx: AudioContext,
    dest: AudioNode
  ): () => void {
    const layerGain = ctx.createGain();
    layerGain.gain.setValueAtTime(0.001, ctx.currentTime);
    layerGain.gain.linearRampToValueAtTime(1.0, ctx.currentTime + 0.35);
    layerGain.connect(dest);

    // 1. Steady 5-Axis CNC Spindle Motor Hum (54 Hz + 108 Hz warm harmonics)
    const spindleLowpass = ctx.createBiquadFilter();
    spindleLowpass.type = 'lowpass';
    spindleLowpass.frequency.setValueAtTime(175, ctx.currentTime);
    spindleLowpass.Q.setValueAtTime(2.2, ctx.currentTime);

    const spindleGain = ctx.createGain();
    spindleGain.gain.setValueAtTime(0.18, ctx.currentTime);
    spindleLowpass.connect(spindleGain);
    spindleGain.connect(layerGain);

    const oscFundamental = ctx.createOscillator();
    oscFundamental.type = 'sawtooth';
    oscFundamental.frequency.setValueAtTime(54, ctx.currentTime);

    const oscHarmonic = ctx.createOscillator();
    oscHarmonic.type = 'triangle';
    oscHarmonic.frequency.setValueAtTime(108.5, ctx.currentTime);

    // Subtle LFO modulating spindle RPM & filter resonance
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.24, ctx.currentTime);
    const lfoFreqGain = ctx.createGain();
    lfoFreqGain.gain.setValueAtTime(2.4, ctx.currentTime);
    const lfoFilterGain = ctx.createGain();
    lfoFilterGain.gain.setValueAtTime(28, ctx.currentTime);

    lfo.connect(lfoFreqGain);
    lfoFreqGain.connect(oscFundamental.frequency);
    lfo.connect(lfoFilterGain);
    lfoFilterGain.connect(spindleLowpass.frequency);

    oscFundamental.connect(spindleLowpass);
    oscHarmonic.connect(spindleLowpass);

    oscFundamental.start();
    oscHarmonic.start();
    lfo.start();

    // 2. Dust-Collection Vacuum Airflow (warm filtered noise bed)
    const vacSource = ctx.createBufferSource();
    vacSource.buffer = this.noiseBuffer!;
    vacSource.loop = true;

    const vacFilter = ctx.createBiquadFilter();
    vacFilter.type = 'bandpass';
    vacFilter.frequency.setValueAtTime(220, ctx.currentTime);
    vacFilter.Q.setValueAtTime(0.85, ctx.currentTime);

    const vacGain = ctx.createGain();
    vacGain.gain.setValueAtTime(0.19, ctx.currentTime);

    vacSource.connect(vacFilter);
    vacFilter.connect(vacGain);
    vacGain.connect(layerGain);
    vacSource.start();

    // 3. Occasional CNC Gantry Servo & PUR Air-Feed Pulse
    const tempNodes = new Set<AudioScheduledSourceNode>();
    const triggerMachiningPass = () => {
      if (!this.ctx || this.mode !== 'factory') return;
      const now = ctx.currentTime;

      // Servo glide hum
      const servo = ctx.createOscillator();
      servo.type = 'sine';
      servo.frequency.setValueAtTime(185, now);
      servo.frequency.linearRampToValueAtTime(265, now + 0.55);
      servo.frequency.linearRampToValueAtTime(195, now + 1.15);

      const servoGain = ctx.createGain();
      servoGain.gain.setValueAtTime(0.0001, now);
      servoGain.gain.linearRampToValueAtTime(0.055, now + 0.2);
      servoGain.gain.exponentialRampToValueAtTime(0.0005, now + 1.2);

      servo.connect(servoGain);
      servoGain.connect(layerGain);
      tempNodes.add(servo);
      servo.onended = () => tempNodes.delete(servo);
      servo.start(now);
      servo.stop(now + 1.25);

      // Brief soft pneumatic clamp release puff at end of pass
      const puff = ctx.createBufferSource();
      puff.buffer = this.noiseBuffer!;
      const puffFilter = ctx.createBiquadFilter();
      puffFilter.type = 'bandpass';
      puffFilter.frequency.setValueAtTime(1250, now + 1.18);
      puffFilter.Q.setValueAtTime(1.4, now + 1.18);
      const puffGain = ctx.createGain();
      puffGain.gain.setValueAtTime(0.0001, now + 1.18);
      puffGain.gain.linearRampToValueAtTime(0.05, now + 1.21);
      puffGain.gain.exponentialRampToValueAtTime(0.0005, now + 1.42);

      puff.connect(puffFilter);
      puffFilter.connect(puffGain);
      puffGain.connect(layerGain);
      tempNodes.add(puff);
      puff.onended = () => tempNodes.delete(puff);
      puff.start(now + 1.18, 0.2, 0.28);
    };

    const intervalId = window.setInterval(triggerMachiningPass, 3800);

    return () => {
      window.clearInterval(intervalId);
      [oscFundamental, oscHarmonic, lfo, vacSource].forEach((n) => {
        try {
          n.stop();
        } catch {
          // Ignore already-stopped nodes
        }
      });
      tempNodes.forEach((n) => {
        try {
          n.stop();
        } catch {
          // Ignore
        }
      });
      tempNodes.clear();
      layerGain.disconnect();
    };
  }

  public playMechanismFeedback(kind: 'hinge' | 'slider', opening: boolean): void {
    if (this.mode === 'off' || !this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    if (kind === 'slider') {
      if (!this.noiseBuffer) return;
      const slideNoise = ctx.createBufferSource();
      slideNoise.buffer = this.noiseBuffer;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.setValueAtTime(1.8, now);
      bp.frequency.setValueAtTime(opening ? 580 : 1280, now);
      bp.frequency.exponentialRampToValueAtTime(opening ? 1280 : 420, now + 0.24);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.11, now + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0005, now + 0.26);

      slideNoise.connect(bp);
      bp.connect(g);
      g.connect(this.masterGain);
      slideNoise.start(now, 0, 0.28);
      slideNoise.stop(now + 0.29);
    } else {
      // Hydraulic soft-close hinge cushion cue
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(opening ? 145 : 112, now);
      osc.frequency.exponentialRampToValueAtTime(opening ? 190 : 58, now + 0.16);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.14, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0005, now + 0.18);

      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.2);
    }
  }

  public dispose(): void {
    if (this.fadeTimer !== null) {
      window.clearTimeout(this.fadeTimer);
      this.fadeTimer = null;
    }
    this.mode = 'off';
    if (this.stopLayer) {
      this.stopLayer();
      this.stopLayer = null;
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
      this.noiseBuffer = null;
    }
  }
}

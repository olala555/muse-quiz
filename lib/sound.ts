export type Voice =
  | "glass"
  | "metal"
  | "concrete"
  | "fabric"
  | "chordWarm"
  | "chordRich"
  | "chordMajor"
  | "arpUp"
  | "arpBounce"
  | "arpBright"
  | "snapLow"
  | "snapHigh"
  | "sineSlide"
  | "sineSustain"
  | "octaveHit"
  | "techBleep"
  | "techBend"
  | "tritone";

type ToneOpts = {
  freq: number;
  type?: OscillatorType;
  vol: number;
  dur: number;
  attack?: number;
  bend?: number;
  detune?: number;
};

type NoiseOpts = {
  dur: number;
  vol: number;
  filterType?: BiquadFilterType;
  freq?: number;
  Q?: number;
  attack?: number;
};

class Synth {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private muted = false;

  private ensure(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctx) return null;
      this.ctx = new Ctx();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.6;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") this.ctx.resume();
    return this.ctx;
  }

  setMuted(m: boolean) {
    this.muted = m;
  }
  isMuted() {
    return this.muted;
  }

  private dest(): AudioNode {
    return this.master ?? this.ctx!.destination;
  }

  // ---------- primitives ----------

  private tone(o: ToneOpts) {
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = o.type ?? "sine";
    if (o.detune) osc.detune.value = o.detune;
    osc.frequency.setValueAtTime(o.freq, now);
    if (o.bend && o.bend !== 1) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(30, o.freq * o.bend),
        now + o.dur
      );
    }
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(o.vol, now + (o.attack ?? 0.005));
    g.gain.exponentialRampToValueAtTime(0.0001, now + o.dur);
    osc.connect(g);
    g.connect(this.dest());
    osc.start(now);
    osc.stop(now + o.dur + 0.05);
  }

  private noise(o: NoiseOpts) {
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;
    const len = Math.max(1, Math.floor(ctx.sampleRate * o.dur));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = o.filterType ?? "lowpass";
    filter.frequency.value = o.freq ?? 1500;
    filter.Q.value = o.Q ?? 1;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(o.vol, now + (o.attack ?? 0.005));
    g.gain.exponentialRampToValueAtTime(0.0001, now + o.dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.dest());
    src.start(now);
    src.stop(now + o.dur + 0.05);
  }

  // ---------- voices ----------

  private vGlass(freq: number) {
    // Crystalline bell with high inharmonic partials.
    const partials = [1, 2.4, 5.4, 8.6];
    const vols = [0.10, 0.06, 0.04, 0.02];
    const decays = [1.6, 1.2, 0.7, 0.4];
    partials.forEach((p, i) =>
      this.tone({
        freq: freq * p,
        type: "sine",
        vol: vols[i],
        dur: decays[i],
        attack: 0.001,
      })
    );
    this.noise({ dur: 0.04, vol: 0.025, filterType: "highpass", freq: 4000 });
  }

  private vMetal(freq: number) {
    // Inharmonic clang (struck-bar partials).
    const partials = [1, 2.756, 5.404, 8.933];
    const vols = [0.11, 0.07, 0.04, 0.018];
    const decays = [1.4, 1.0, 0.6, 0.3];
    partials.forEach((p, i) =>
      this.tone({
        freq: freq * p,
        type: "sine",
        vol: vols[i],
        dur: decays[i],
        attack: 0.001,
      })
    );
    this.noise({ dur: 0.05, vol: 0.035, filterType: "highpass", freq: 5000 });
  }

  private vConcrete(freq: number) {
    // Sub thud with quick downward bend + low-passed noise.
    this.tone({
      freq: freq * 1.4,
      type: "sine",
      vol: 0.20,
      dur: 0.45,
      attack: 0.001,
      bend: 0.45,
    });
    this.noise({ dur: 0.13, vol: 0.06, filterType: "lowpass", freq: 600 });
  }

  private vFabric(freq: number) {
    // Soft warm puff.
    this.noise({
      dur: 0.45,
      vol: 0.07,
      filterType: "bandpass",
      freq: 800,
      Q: 0.7,
      attack: 0.06,
    });
    this.tone({ freq, type: "sine", vol: 0.05, dur: 0.6, attack: 0.08 });
    this.tone({
      freq: freq * 1.5,
      type: "sine",
      vol: 0.025,
      dur: 0.5,
      attack: 0.1,
    });
  }

  private vChord(
    freq: number,
    semitones: number[],
    dur: number,
    vol: number,
    type: OscillatorType = "sine"
  ) {
    semitones.forEach((st) => {
      const f = freq * Math.pow(2, st / 12);
      this.tone({
        freq: f,
        type,
        vol: vol / Math.sqrt(semitones.length),
        dur,
        attack: 0.04,
      });
    });
  }

  private vArp(
    freq: number,
    semitones: number[],
    gap: number,
    type: OscillatorType,
    vol: number,
    dur: number
  ) {
    semitones.forEach((st, i) => {
      window.setTimeout(() => {
        const f = freq * Math.pow(2, st / 12);
        this.tone({ freq: f, type, vol, dur, attack: 0.005 });
      }, i * gap * 1000);
    });
  }

  private vSnap(freq: number, vol: number) {
    this.tone({
      freq,
      type: "triangle",
      vol,
      dur: 0.12,
      attack: 0.001,
      bend: 0.5,
    });
    this.noise({ dur: 0.04, vol: 0.04, filterType: "highpass", freq: 3000 });
  }

  private vSlide(freq: number, dur: number, bend: number, vol: number) {
    this.tone({ freq, type: "sine", vol, dur, attack: 0.05, bend });
    this.tone({
      freq: freq * 0.5,
      type: "sine",
      vol: vol * 0.5,
      dur,
      attack: 0.06,
      bend,
    });
  }

  private vSustain(freq: number) {
    this.tone({ freq, type: "sine", vol: 0.05, dur: 1.5, attack: 0.25 });
    this.tone({
      freq: freq * 2,
      type: "sine",
      vol: 0.022,
      dur: 1.4,
      attack: 0.3,
    });
  }

  private vOctave(freq: number) {
    this.tone({ freq, type: "sine", vol: 0.10, dur: 0.7, attack: 0.01 });
    this.tone({
      freq: freq * 4,
      type: "sine",
      vol: 0.06,
      dur: 0.5,
      attack: 0.005,
    });
  }

  private vTechBleep(freq: number) {
    this.tone({
      freq,
      type: "square",
      vol: 0.05,
      dur: 0.18,
      attack: 0.002,
      detune: -10,
    });
    this.tone({
      freq,
      type: "square",
      vol: 0.05,
      dur: 0.18,
      attack: 0.002,
      detune: 10,
    });
    this.tone({ freq: freq * 2, type: "sine", vol: 0.03, dur: 0.15 });
  }

  private vTechBend(freq: number) {
    this.tone({
      freq,
      type: "sawtooth",
      vol: 0.06,
      dur: 0.6,
      attack: 0.005,
      bend: 2,
    });
    this.tone({
      freq: freq * 1.5,
      type: "sine",
      vol: 0.04,
      dur: 0.5,
      attack: 0.04,
    });
  }

  private vTritone(freq: number) {
    // Tense tritone, then resolves to a perfect fifth.
    this.tone({ freq, type: "sine", vol: 0.07, dur: 0.4 });
    this.tone({
      freq: freq * Math.SQRT2,
      type: "sine",
      vol: 0.07,
      dur: 0.4,
    });
    window.setTimeout(() => {
      this.tone({ freq, type: "sine", vol: 0.08, dur: 0.7, attack: 0.02 });
      this.tone({
        freq: freq * 1.5,
        type: "sine",
        vol: 0.08,
        dur: 0.7,
        attack: 0.02,
      });
    }, 320);
  }

  // ---------- public ----------

  play(voice: Voice, tone: number) {
    if (this.muted) return;
    if (!this.ensure()) return;
    switch (voice) {
      case "glass":       return this.vGlass(tone);
      case "metal":       return this.vMetal(tone);
      case "concrete":    return this.vConcrete(tone);
      case "fabric":      return this.vFabric(tone);
      case "chordWarm":   return this.vChord(tone, [0, 7, 12], 1.2, 0.10);
      case "chordRich":   return this.vChord(tone, [0, 4, 7, 11], 1.5, 0.09);
      case "chordMajor":  return this.vChord(tone, [0, 4, 7], 0.7, 0.10);
      case "arpUp":       return this.vArp(tone, [0, 4, 7, 12], 0.09, "sine", 0.08, 0.35);
      case "arpBounce":   return this.vArp(tone, [0, 7, 4, 12], 0.07, "triangle", 0.07, 0.18);
      case "arpBright":   return this.vArp(tone, [0, 4, 7, 12, 16], 0.06, "triangle", 0.06, 0.16);
      case "snapLow":     return this.vSnap(tone, 0.13);
      case "snapHigh":    return this.vSnap(tone, 0.10);
      case "sineSlide":   return this.vSlide(tone, 1.0, 0.6, 0.09);
      case "sineSustain": return this.vSustain(tone);
      case "octaveHit":   return this.vOctave(tone);
      case "techBleep":   return this.vTechBleep(tone);
      case "techBend":    return this.vTechBend(tone);
      case "tritone":     return this.vTritone(tone);
    }
  }

  preview(voice: Voice, tone: number) {
    if (this.muted) return;
    if (!this.ensure()) return;
    // Quiet, instant flavor of the answer's sound.
    switch (voice) {
      case "glass":
        return this.tone({
          freq: tone * 2.4,
          type: "sine",
          vol: 0.025,
          dur: 0.18,
          attack: 0.001,
        });
      case "metal":
        return this.tone({
          freq: tone * 1.3,
          type: "sine",
          vol: 0.025,
          dur: 0.16,
          attack: 0.001,
        });
      case "concrete":
        return this.tone({
          freq: tone * 1.2,
          type: "sine",
          vol: 0.030,
          dur: 0.10,
          attack: 0.001,
          bend: 0.6,
        });
      case "fabric":
        return this.noise({
          dur: 0.18,
          vol: 0.030,
          filterType: "bandpass",
          freq: 900,
          Q: 0.7,
          attack: 0.04,
        });
      case "snapLow":
      case "snapHigh":
        return this.tone({
          freq: tone,
          type: "triangle",
          vol: 0.022,
          dur: 0.06,
          attack: 0.001,
          bend: 0.7,
        });
      case "sineSustain":
        return this.tone({
          freq: tone,
          type: "sine",
          vol: 0.014,
          dur: 0.32,
          attack: 0.04,
        });
      case "techBleep":
      case "techBend":
        return this.tone({
          freq: tone,
          type: "square",
          vol: 0.020,
          dur: 0.08,
          attack: 0.001,
          detune: 6,
        });
      case "octaveHit":
        return this.tone({
          freq: tone,
          type: "sine",
          vol: 0.022,
          dur: 0.18,
          attack: 0.005,
        });
      default:
        // chord/arp/slide/tritone — single root note glimpse
        return this.tone({
          freq: tone,
          type: "sine",
          vol: 0.022,
          dur: 0.20,
          attack: 0.01,
        });
    }
  }

  whoosh() {
    if (this.muted) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * 0.55);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.value = 1.4;
    filter.frequency.setValueAtTime(380, now);
    filter.frequency.exponentialRampToValueAtTime(1900, now + 0.4);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.07, now + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.dest());
    src.start(now);
    src.stop(now + 0.55);
  }
}

export const synth = new Synth();

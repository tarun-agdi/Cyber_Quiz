/* ==========================================================================
   OPERATION BLACKOUT — AUDIO
   Synthesized via Web Audio API rather than Howler + mp3 assets: the brief
   requires the whole experience to run with no internet and no bundled
   binary assets, so every cue below is generated in-browser at call time.
   Sounds stay subtle — short sine/triangle tones, never harsh or "hacker".
   ========================================================================== */

const Sound = (() => {
  let ctx = null;
  let muted = false;

  function ensureCtx() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function tone({ freq = 440, duration = 0.12, type = "sine", gain = 0.06, glideTo = null, delay = 0 }) {
    if (muted) return;
    const c = ensureCtx();
    const t0 = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (glideTo) osc.frequency.exponentialRampToValueAtTime(glideTo, t0 + duration);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(g).connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  }

  return {
    unlock() { ensureCtx(); },
    setMuted(v) { muted = v; },
    click() { tone({ freq: 520, duration: 0.07, type: "sine", gain: 0.05 }); },
    hover() { tone({ freq: 700, duration: 0.04, type: "sine", gain: 0.02 }); },
    correct() {
      tone({ freq: 520, duration: 0.1, type: "triangle", gain: 0.06 });
      tone({ freq: 780, duration: 0.16, type: "triangle", gain: 0.05, delay: 0.09 });
    },
    wrong() {
      tone({ freq: 260, duration: 0.18, type: "sawtooth", gain: 0.045, glideTo: 160 });
    },
    notify() { tone({ freq: 660, duration: 0.09, type: "sine", gain: 0.045 }); },
    missionComplete() {
      [523, 659, 784, 1046].forEach((f, i) => tone({ freq: f, duration: 0.22, type: "triangle", gain: 0.05, delay: i * 0.1 }));
    },
    countdownTick() { tone({ freq: 440, duration: 0.05, type: "square", gain: 0.03 }); },
    boot() { tone({ freq: 300, duration: 0.5, type: "sine", gain: 0.04, glideTo: 620 }); }
  };
})();

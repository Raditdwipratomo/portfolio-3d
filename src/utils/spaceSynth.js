/**
 * Lightweight Web Audio API generative ambient & lo-fi synth engine.
 * Provides zero-dependency background music for the portfolio player
 * before custom .mp3/.wav files are added to public/music/.
 */

const SYNTH_PRESETS = {
  orbit: {
    stepMs: 650,
    chordEverySteps: 4,
    filterCutoff: 880,
    padGain: 0.085,
    bassGain: 0.14,
    arpGain: 0.055,
    chords: [
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [164.81, 196.0, 246.94, 293.66], // Em7
      [146.83, 174.61, 220.0, 261.63, 329.63], // Dm9
      [130.81, 164.81, 196.0, 246.94], // Cmaj7
    ],
    bass: [87.31, 82.41, 73.42, 65.41],
    arpPool: [329.63, 392.0, 440.0, 523.25, 659.25],
    arpPattern: [0, null, 2, 1, 3, null, 4, 2],
  },
  nebula: {
    stepMs: 850,
    chordEverySteps: 4,
    filterCutoff: 680,
    padGain: 0.095,
    bassGain: 0.15,
    arpGain: 0.04,
    chords: [
      [130.81, 196.0, 293.66], // Csus2
      [110.0, 164.81, 246.94], // Asus2
      [116.54, 174.61, 261.63], // Bbsus2
      [98.0, 146.83, 220.0], // Gsus2
    ],
    bass: [65.41, 55.0, 58.27, 49.0],
    arpPool: [261.63, 293.66, 392.0, 440.0, 587.33],
    arpPattern: [0, null, null, 2, null, 3, null, 4],
  },
  starlight: {
    stepMs: 420,
    chordEverySteps: 8,
    filterCutoff: 1120,
    padGain: 0.07,
    bassGain: 0.12,
    arpGain: 0.065,
    chords: [
      [220.0, 261.63, 329.63, 392.0], // Am7
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [130.81, 164.81, 196.0, 246.94], // Cmaj7
      [196.0, 246.94, 293.66, 349.23], // G6/7
    ],
    bass: [110.0, 87.31, 65.41, 98.0],
    arpPool: [329.63, 392.0, 440.0, 523.25, 587.33, 659.25],
    arpPattern: [0, 2, 3, 5, 4, 2, 1, 3],
  },
};

function scheduleVoice(ctx, dest, freq, startTime, durationSec, type, peakGain, attackSec = 0.08) {
  const osc = ctx.createOscillator();
  const env = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);

  const safeAttack = Math.min(attackSec, durationSec * 0.4);
  env.gain.setValueAtTime(0.0001, startTime);
  env.gain.linearRampToValueAtTime(peakGain, startTime + safeAttack);
  env.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec);

  osc.connect(env);
  env.connect(dest);

  osc.start(startTime);
  osc.stop(startTime + durationSec + 0.03);
  osc.onended = () => {
    osc.disconnect();
    env.disconnect();
  };
}

/**
 * Creates a controllable Web Audio synth instance bound to an AudioContext and destination node.
 */
export function createSynthPlayer(ctx, destination) {
  let timerId = null;
  let synthBus = null;
  let lowpass = null;
  let stepIndex = 0;
  let activePreset = null;

  const ensureBus = (cutoffHz) => {
    if (!synthBus) {
      lowpass = ctx.createBiquadFilter();
      lowpass.type = "lowpass";
      lowpass.Q.value = 0.7;

      synthBus = ctx.createGain();
      synthBus.gain.value = 1;

      lowpass.connect(synthBus);
      synthBus.connect(destination);
    }
    lowpass.frequency.setTargetAtTime(cutoffHz, ctx.currentTime, 0.05);
  };

  const triggerStep = () => {
    if (!activePreset || !lowpass) return;

    const preset = activePreset;
    const now = ctx.currentTime + 0.04;
    const stepSec = preset.stepMs / 1000;
    const chordDuration = stepSec * preset.chordEverySteps;
    const barIndex =
      Math.floor(stepIndex / preset.chordEverySteps) % preset.chords.length;

    if (stepIndex % preset.chordEverySteps === 0) {
      const chord = preset.chords[barIndex];
      const perVoiceGain = preset.padGain / chord.length;
      for (const freq of chord) {
        scheduleVoice(ctx, lowpass, freq, now, chordDuration * 0.98, "triangle", perVoiceGain, chordDuration * 0.28);
      }
      scheduleVoice(ctx, lowpass, preset.bass[barIndex], now, chordDuration * 0.92, "sine", preset.bassGain, 0.12);
    }

    const arpIdx = preset.arpPattern[stepIndex % preset.arpPattern.length];
    if (arpIdx !== null && arpIdx < preset.arpPool.length) {
      scheduleVoice(
        ctx,
        lowpass,
        preset.arpPool[arpIdx],
        now,
        stepSec * 1.4,
        "sine",
        preset.arpGain,
        0.025
      );
    }

    stepIndex += 1;
  };

  const stop = () => {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
    if (synthBus) {
      const now = ctx.currentTime;
      synthBus.gain.cancelScheduledValues(now);
      synthBus.gain.setValueAtTime(synthBus.gain.value, now);
      synthBus.gain.linearRampToValueAtTime(0.0001, now + 0.08);
    }
    activePreset = null;
  };

  const start = (presetKey = "orbit", startSeconds = 0) => {
    stop();
    const preset = SYNTH_PRESETS[presetKey] || SYNTH_PRESETS.orbit;
    activePreset = preset;
    stepIndex = Math.max(0, Math.floor((startSeconds * 1000) / preset.stepMs));

    ensureBus(preset.filterCutoff);
    const now = ctx.currentTime;
    synthBus.gain.cancelScheduledValues(now);
    synthBus.gain.setValueAtTime(0.0001, now);
    synthBus.gain.linearRampToValueAtTime(1, now + 0.12);

    triggerStep();
    timerId = setInterval(triggerStep, preset.stepMs);
  };

  const dispose = () => {
    stop();
    if (lowpass) {
      lowpass.disconnect();
      lowpass = null;
    }
    if (synthBus) {
      synthBus.disconnect();
      synthBus = null;
    }
  };

  return { start, stop, dispose };
}

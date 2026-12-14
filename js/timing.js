(() => {
  "use strict";

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  class SpeedRamp {
    constructor() {
      this.start = 120;
      this.target = 120;
      this.durationSec = 600;
      this.startedAt = 0;
    }

    configure({ start, target, minutes }) {
      const s = Number.isFinite(start) ? start : this.start;
      const tg = Number.isFinite(target) ? target : this.target;
      const m = Number.isFinite(minutes) ? minutes : 1;
      this.start = clamp(s, 30, 300);
      this.target = clamp(tg, 30, 300);
      this.durationSec = Math.max(1, m) * 60;
    }

    begin(atTime) {
      this.startedAt = atTime;
    }

    sample(atTime) {
      const now = Number.isFinite(atTime) ? atTime : this.startedAt;
      const elapsed = Math.max(0, now - this.startedAt);
      const progress = clamp(elapsed / this.durationSec, 0, 1);
      const bpm = this.start + (this.target - this.start) * progress;
      return { bpm: Math.round(bpm), progress, rampDone: progress >= 1 };
    }
  }

  class SpeedLoopCadence {
    constructor(bars = 4) {
      this.bars = Number.isFinite(bars) ? Math.max(1, Math.round(bars)) : 4;
      this.beatCount = 0;
      this.beatsPerBar = 4;
    }

    reset(bars = this.bars) {
      this.bars = Number.isFinite(bars) ? Math.max(1, Math.round(bars)) : this.bars;
      this.beatCount = 0;
    }

    advance(beatsPerBar) {
      const perBar = Number.isFinite(beatsPerBar) && beatsPerBar >= 1 ? Math.round(beatsPerBar) : this.beatsPerBar;
      this.beatsPerBar = perBar;
      this.beatCount += 1;
      const phraseBeats = perBar * this.bars;
      return this.beatCount > 1 && (this.beatCount - 1) % phraseBeats === 0;
    }

    get bar() {
      if (this.beatCount === 0) return 1;
      return Math.floor((this.beatCount - 1) / this.beatsPerBar) % this.bars + 1;
    }
  }

  class EnduranceWorkout {
    constructor({ practiceSeconds, restSeconds, sessions }) {
      const practice = Number.isFinite(practiceSeconds) ? practiceSeconds : 30;
      const rest = Number.isFinite(restSeconds) ? restSeconds : 0;
      const sessionCount = Number.isFinite(sessions) ? sessions : 1;
      this.practiceSeconds = Math.max(1, practice);
      this.restSeconds = Math.max(0, rest);
      this.sessions = Math.max(1, sessionCount);
      this.currentSession = 0;
      this.phase = "idle";
      this.phaseEndsAt = 0;
    }

    start(atTime) {
      const t = Number.isFinite(atTime) ? atTime : 0;
      this.currentSession = 1;
      this.phase = "practice";
      this.phaseEndsAt = t + this.practiceSeconds;
    }

    advance(atTime) {
      if (!Number.isFinite(atTime)) return null;
      if (this.phase === "idle" || atTime < this.phaseEndsAt) return null;
      if (this.phase === "practice") {
        if (this.currentSession >= this.sessions) return "complete";
        if (this.restSeconds > 0) {
          this.phase = "rest";
          this.phaseEndsAt += this.restSeconds;
          return "rest";
        }
      }
      this.currentSession += 1;
      this.phase = "practice";
      this.phaseEndsAt = atTime + this.practiceSeconds;
      return "practice";
    }
  }

  const initialBpm = (mode, bpm, loopStart) =>
    mode === "speedloop"
      ? clamp(Number.isFinite(loopStart) ? loopStart : 120, 30, 300)
      : (Number.isFinite(bpm) ? bpm : 120);

  const practiceTimerEnd = (atTime, enabled, minutes) =>
    enabled ? (Number.isFinite(atTime) ? atTime : 0) + Math.max(1, Number.isFinite(minutes) ? minutes : 1) * 60 : null;

  const api = { SpeedRamp, SpeedLoopCadence, EnduranceWorkout, initialBpm, practiceTimerEnd };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.MetronomeTiming = api;
})();

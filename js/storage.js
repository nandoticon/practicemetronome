(() => {
  "use strict";

  const KEY = "metronome.settings.v1";
  const HISTORY_KEY = "metronome.sessions.v1";
  const WAIT_MS = 250;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const defaults = Object.freeze({
    bpm: 120,
    beatsPerBar: 4,
    mode: "metronome",
    endurancePracticeSeconds: 30,
    enduranceRestSeconds: 30,
    enduranceSessions: 4,
    timerEnabled: false,
    timerMinutes: 5,
    countdownEnabled: false,
    countdownBeats: 4,
    loopStart: 60,
    loopTarget: 120,
    loopMinutes: 10,
    loopBars: 4,
    volume: 0.65,
    clickTone: "classic",
    wakeLockEnabled: false,
    theme: "dark",
    language: "en-US",
    subdivisions: 1,
    accentPattern: "downbeat",
    vibrateEnabled: false,
    midiEnabled: false,
    accentBeats: null,
    dailyGoalMinutes: 10,
    presets: [],
    streakDays: 0,
    lastPracticeDate: null,
    totalPracticeMinutes: 0,
  });
  const validTones = new Set(["soft", "classic", "bright"]);
  const validAccents = new Set(["downbeat", "backbeat", "every", "none", "custom"]);
  const validLanguages = new Set(["en-US", "pt-BR", "es", "it", "fr", "de", "ja", "zh-CN", "ko"]);
  let saveTimer = 0;
  let pendingState = null;

  const load = () => {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return { ...defaults };
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return { ...defaults };
      const number = (key, min, max) => {
        if (parsed[key] === undefined || parsed[key] === null || parsed[key] === "") return defaults[key];
        const value = Number(parsed[key]);
        return Number.isFinite(value) ? clamp(value, min, max) : defaults[key];
      };
      return {
        bpm: Math.round(number("bpm", 30, 300)),
        beatsPerBar: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].includes(Number(parsed.beatsPerBar)) ? Number(parsed.beatsPerBar) : defaults.beatsPerBar,
        mode: ["metronome", "speedloop", "endurance"].includes(parsed.mode) ? parsed.mode : defaults.mode,
        endurancePracticeSeconds: Math.round(number("endurancePracticeSeconds", 1, 3600)),
        enduranceRestSeconds: Math.round(number("enduranceRestSeconds", 0, 3600)),
        enduranceSessions: Math.round(number("enduranceSessions", 1, 99)),
        timerEnabled: typeof parsed.timerEnabled === "boolean" ? parsed.timerEnabled : defaults.timerEnabled,
        timerMinutes: Math.round(number("timerMinutes", 1, 180)),
        countdownEnabled: typeof parsed.countdownEnabled === "boolean" ? parsed.countdownEnabled : defaults.countdownEnabled,
        countdownBeats: [4, 8].includes(Number(parsed.countdownBeats)) ? Number(parsed.countdownBeats) : defaults.countdownBeats,
        loopStart: Math.round(number("loopStart", 30, 300)),
        loopTarget: Math.round(number("loopTarget", 30, 300)),
        loopMinutes: Math.round(number("loopMinutes", 1, 120)),
        loopBars: Math.round(number("loopBars", 1, 32)),
        volume: number("volume", 0, 1),
        clickTone: validTones.has(parsed.clickTone) ? parsed.clickTone : defaults.clickTone,
        wakeLockEnabled: typeof parsed.wakeLockEnabled === "boolean" ? parsed.wakeLockEnabled : defaults.wakeLockEnabled,
        theme: ["system", "dark", "light"].includes(parsed.theme) ? parsed.theme : defaults.theme,
        language: validLanguages.has(parsed.language) ? parsed.language : defaults.language,
        subdivisions: [1, 2, 4].includes(Number(parsed.subdivisions)) ? Number(parsed.subdivisions) : defaults.subdivisions,
        accentPattern: validAccents.has(parsed.accentPattern) ? parsed.accentPattern : defaults.accentPattern,
        vibrateEnabled: typeof parsed.vibrateEnabled === "boolean" ? parsed.vibrateEnabled : defaults.vibrateEnabled,
        midiEnabled: typeof parsed.midiEnabled === "boolean" ? parsed.midiEnabled : defaults.midiEnabled,
        accentBeats: Array.isArray(parsed.accentBeats) ? parsed.accentBeats.map((v) => Boolean(v)) : defaults.accentBeats,
        dailyGoalMinutes: Math.round(number("dailyGoalMinutes", 1, 240)),
        presets: Array.isArray(parsed.presets) ? parsed.presets.filter((p) => p && typeof p === "object" && typeof p.name === "string").slice(0, 20) : defaults.presets,
        streakDays: Math.round(number("streakDays", 0, 3650)),
        lastPracticeDate: typeof parsed.lastPracticeDate === "string" ? parsed.lastPracticeDate : defaults.lastPracticeDate,
        totalPracticeMinutes: Math.round(number("totalPracticeMinutes", 0, 1000000)),
      };
    } catch {
      return { ...defaults };
    }
  };

  const writeSettings = (state) => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); return true; } catch { return false; }
  };

  const flush = () => {
    if (!saveTimer) return true;
    clearTimeout(saveTimer);
    saveTimer = 0;
    const state = pendingState;
    pendingState = null;
    return state ? writeSettings(state) : true;
  };

  const save = (state) => {
    pendingState = state;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(flush, WAIT_MS);
  };

  // Write pending settings now, so a change made just before the page closes is not lost.
  if (typeof window !== "undefined") {
    window.addEventListener("pagehide", flush);
    window.addEventListener("beforeunload", flush);
  }

  const loadSessions = () => {
    try {
      const sessions = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      if (!Array.isArray(sessions)) return [];
      return sessions.filter((session) =>
        session &&
        Number.isFinite(session.startedAt) &&
        Number.isFinite(session.durationSec) &&
        Number.isFinite(session.startBpm) &&
        Number.isFinite(session.endBpm) &&
        typeof session.mode === "string"
      ).slice(0, 10);
    } catch {
      return [];
    }
  };

  const saveSession = (session) => {
    try {
      const sessions = [session, ...loadSessions()].slice(0, 10);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(sessions));
      return sessions;
    } catch {
      return loadSessions();
    }
  };

  const clearSessions = () => {
    try {
      localStorage.removeItem(HISTORY_KEY);
    } catch {
      return false;
    }
    return true;
  };

  const api = { load, save, flush, loadSessions, saveSession, clearSessions };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.MetronomeStorage = Object.freeze(api);
})();

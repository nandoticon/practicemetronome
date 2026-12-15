/**
 * Practice Metronome
 *
 * Timing model:
 *  - A lookahead scheduler (timer fires every ~25ms) queues clicks on the
 *    AudioContext timeline up to ~120ms ahead. Each click is an OscillatorNode
 *    started/stopped at an exact AudioContext time, so timing is sample-accurate
 *    and independent of JS timer jitter.
 *  - The visual beat indicator is driven from a queue of {time, beat} events
 *    that are drawn when the audio clock reaches them.
 */

(() => {
  "use strict";

  /* ============================================================
   * Constants & configuration
   * ============================================================ */
  const CONFIG = Object.freeze({
    MIN_BPM: 30,
    MAX_BPM: 300,
    DEFAULT_BPM: 120,
    DEFAULT_BEATS: 4,
    SCHEDULE_AHEAD: 1.0,       // seconds of audio queued in advance (background tab accuracy)
    SCHEDULER_INTERVAL: 25,    // ms between scheduler wakeups
    CLICK_DURATION: 0.045,     // seconds
    CLICK_FREQ_DOWN: 1600,     // Hz, accented downbeat
    CLICK_FREQ_UP: 1000,       // Hz, other beats
    CLICK_PEAK: 0.9,
    CLICK_PEAK_UP: 0.55,
    CLICK_PEAK_SUB: 0.28,
    TAP_WINDOW_MS: 2000,       // taps older than this reset the sequence
    TAP_MAX_SAMPLES: 6,
    TAP_MIN_SAMPLES: 2,
    COUNTIN_LABEL_MS: 0,
  });

  const MODES = Object.freeze({ METRONOME: "metronome", SPEEDLOOP: "speedloop", ENDURANCE: "endurance" });

  /* ============================================================
   * Utilities
   * ============================================================ */
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const toInt = (value, fallback) => {
    const n = Number.parseInt(value, 10);
    return Number.isFinite(n) ? n : fallback;
  };
  const formatTime = (totalSeconds) => {
    const s = Math.max(0, Math.ceil(totalSeconds));
    const m = Math.floor(s / 60);
    const r = s % 60;
    const format = new Intl.NumberFormat(window.MetronomeI18n?.language || "en-US", {
      minimumIntegerDigits: 2,
      useGrouping: false,
    });
    return `${format.format(m)}:${format.format(r)}`;
  };
  const t = (key, params) => window.MetronomeI18n.translate(key, params);
  const { SpeedRamp, SpeedLoopCadence, EnduranceWorkout, initialBpm, practiceTimerEnd } = window.MetronomeTiming;
  const { AudioEngine, Scheduler } = window.createMetronomeAudio({ CONFIG, clamp });
  const { BeatVisualizer, TapTempo } = window.createMetronomeAppControls({ CONFIG, t });

  /* ============================================================
   * Application controller
   * ============================================================ */
  class MetronomeApp {
    constructor() {
      this.state = window.MetronomeStorage.load();
      this.engine = new AudioEngine();

      // DOM refs
      this.el = {
        bpmDisplay: document.querySelector(".bpm-display"),
        bpmValue: document.getElementById("bpmValue"),
        tempoTitle: document.getElementById("tempoTitle"),
        loopTempoContext: document.getElementById("loopTempoContext"),
        slider: document.getElementById("tempoSlider"),
        minus5: document.getElementById("minus5"),
        minus1: document.getElementById("minus1"),
        plus1: document.getElementById("plus1"),
        plus5: document.getElementById("plus5"),
        playBtn: document.getElementById("playBtn"),
        playLabel: document.getElementById("playLabel"),
        tapBtn: document.getElementById("tapBtn"),
        consoleActions: document.querySelector(".console-actions"),
        stickyPlayback: document.getElementById("stickyPlayback"),
        stickyPlayBtn: document.getElementById("stickyPlayBtn"),
        stickyPlayLabel: document.getElementById("stickyPlayLabel"),
        stickyTapBtn: document.getElementById("stickyTapBtn"),
        beatRow: document.getElementById("beatRow"),
        meterLabel: document.getElementById("meterLabel"),
        statusLine: document.getElementById("statusLine"),
        readout: document.getElementById("readout"),
        beatsPerBar: document.getElementById("beatsPerBar"),
        timerEnabled: document.getElementById("timerEnabled"),
        timerFields: document.getElementById("timerFields"),
        timerMinutes: document.getElementById("timerMinutes"),
        clickTone: document.getElementById("clickTone"),
        subdivisions: document.getElementById("subdivisions"),
        accentPattern: document.getElementById("accentPattern"),
        volume: document.getElementById("volume"),
        volumeValue: document.getElementById("volumeValue"),
        countdownEnabled: document.getElementById("countdownEnabled"),
        countdownFields: document.getElementById("countdownFields"),
        countdownBeats: document.getElementById("countdownBeats"),
        speedloopFields: document.getElementById("speedloopFields"),
        loopStart: document.getElementById("loopStart"),
        loopTarget: document.getElementById("loopTarget"),
        loopMinutes: document.getElementById("loopMinutes"),
        loopBars: document.getElementById("loopBars"),
        loopHint: document.getElementById("loopHint"),
        loopProgress: document.getElementById("loopProgress"),
        enduranceFields: document.getElementById("enduranceFields"),
        endurancePracticeSeconds: document.getElementById("endurancePracticeSeconds"),
        enduranceRestSeconds: document.getElementById("enduranceRestSeconds"),
        enduranceSessions: document.getElementById("enduranceSessions"),
        enduranceProgress: document.getElementById("enduranceProgress"),
        enduranceCommand: document.getElementById("enduranceCommand"),
        enduranceStage: document.getElementById("enduranceStage"),
        enduranceCountdown: document.getElementById("enduranceCountdown"),
        progressElapsed: document.getElementById("progressElapsed"),
        enduranceProgressFill: document.getElementById("enduranceProgressFill"),
        enduranceProgressTrack: document.getElementById("enduranceProgressTrack"),
        timerOption: document.querySelector(".timer-option"),
        progressFill: document.getElementById("progressFill"),
        progressTrack: document.getElementById("progressTrack"),
        progressText: document.getElementById("progressText"),
        phraseLabel: document.getElementById("phraseLabel"),
        metronomePanel: document.getElementById("metronomePanel"),
        wakeLockEnabled: document.getElementById("wakeLockEnabled"),
        wakeLockStatus: document.getElementById("wakeLockStatus"),
        vibrateEnabled: document.getElementById("vibrateEnabled"),
        midiEnabled: document.getElementById("midiEnabled"),
        accentBeatsRow: document.getElementById("accentBeatsRow"),
        accentBeats: document.getElementById("accentBeats"),
        presetSelect: document.getElementById("presetSelect"),
        presetLoad: document.getElementById("presetLoad"),
        presetSave: document.getElementById("presetSave"),
        presetDelete: document.getElementById("presetDelete"),
        streakLabel: document.getElementById("streakLabel"),
        historyExport: document.getElementById("historyExport"),
        installBtn: document.getElementById("installBtn"),
        settingsHint: document.getElementById("settingsHint"),
        themeSelect: document.getElementById("themeSelect"),
        languageSelect: document.getElementById("languageSelect"),
        historyList: document.getElementById("historyList"),
        historyEmpty: document.getElementById("historyEmpty"),
        historyClear: document.getElementById("historyClear"),
        tabs: Array.from(document.querySelectorAll(".tab")),
      };

      this.visualizer = new BeatVisualizer(this.el.beatRow, (beatIndex, time) => {
        this.updatePhraseIndicator(beatIndex, time);
      });
      this.visualizer.attach(this.engine);
      this.visualizer.setSubdivisions(this.state.subdivisions);

      this.scheduler = new Scheduler(this.engine, (beatIndex, time, count) => {
        this.visualizer.enqueue(beatIndex, time, count);
        this.handleScheduledBeat(time, count);
        this.triggerHaptic(beatIndex);
        this.sendMidiClock();
      });

      this.tap = new TapTempo((bpm) => this.setBpm(bpm, { fromTap: true }));
      this.ramp = new SpeedRamp();
      this.speedLoopCadence = new SpeedLoopCadence(this.state.loopBars);
      this.enduranceWorkout = null;

      this.running = false;
      this.phase = "idle";          // idle | countin | playing
      this.sessionStartTime = 0;    // audio-clock time main session started
      this.speedLoopBar = 0;
      this.pendingSpeedLoopBeats = [];
      this.timerEndTime = null;     // audio-clock time when timer expires
      this.countInEndTime = null;
      this.wakeLock = null;
      this.wakeLockPending = false;
      this.wakeLockMessageKey = "";
      this.statusMessageKey = "";
      this.statusMessageParams = {};
      this.rafId = null;
      this.alertShown = false;
      this.sessionLogged = false;
      this.bindEvents();
      this.observePlaybackControls();
      this.applyStateToUI();
      this.applyTheme(this.state.theme);
      this.applyLanguage(this.state.language);
      this.bindColorScheme();
      this.visualizer.rebuild(this.state.beatsPerBar);
      this.updateBeatCounter();
      this.renderHistory();
    }

  }

  Object.assign(MetronomeApp.prototype, window.createMetronomeAppUiMethods({ MODES, CONFIG, t, formatTime }));
  Object.assign(MetronomeApp.prototype, window.createMetronomeTransportMethods({ MODES, CONFIG, t, formatTime, clamp, toInt, EnduranceWorkout, initialBpm, practiceTimerEnd }));
  Object.assign(MetronomeApp.prototype, window.createMetronomeTrainingMethods({ MODES, t, formatTime, CONFIG }));

  /* ============================================================
   * Boot
   * ============================================================ */
  const boot = () => {
    try {
      window.metronome = new MetronomeApp();
    } catch (err) {
      console.error(err);
      const line = document.getElementById("statusLine");
      if (line) line.textContent = window.MetronomeI18n.translate("appInitFailed");
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

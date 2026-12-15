(() => {
  "use strict";
  const locale = {
      pageTitle: "Practice Metronome — Find your rhythm",
      appName: "Practice Metronome",
      tagline: "Find your rhythm. Build your pace.",
      homeLabel: "Practice Metronome home",
      language: "Language",
      theme: "Theme",
      themeSystem: "System",
      themeDark: "Dark",
      themeLight: "Light",
      yourPulse: "YOUR PULSE",
      beatIndicator: "Beat indicator",
      beat: "Beat {current} of {total}",
      bar: "Bar {current} of {total}",
      setYourPace: "SET YOUR PACE",
      tempo: "Tempo",
      manualTempo: "Manual tempo",
      adjustTempo: "Adjust tempo",
      decrease5: "Decrease 5 BPM",
      decrease1: "Decrease 1 BPM",
      increase1: "Increase 1 BPM",
      increase5: "Increase 5 BPM",
      tempoSlider: "Tempo slider",
      keyboardHint: "↑/↓ adjust · Shift + arrows: ±5 · Space: start/stop · T: tap",
      start: "Start",
      stop: "Stop",
      tapTempo: "Tap tempo",
      mode: "Mode",
      metronome: "Metronome",
      speedLoop: "Speed Loop",
      enduranceTraining: "Endurance",
      fixedTempo: "FIXED TEMPO",
      metronomePractice: "Metronome practice",
      metronomeDescription: "Set your tempo above and start a steady beat. Shared meter, sound, count-in, and timer options are below.",
      progressiveTempo: "PROGRESSIVE TEMPO",
      speedLoopSetup: "Speed Loop setup",
      speedLoopDescription: "Build speed in structured phrases. Tempo changes only at the start of each selected bar group.",
      rampSettings: "Ramp settings",
      startBpm: "Start BPM",
      speedLoopTempoContext: "Speed Loop: {start} → {target} BPM",
      targetBpm: "Target BPM",
      rampDuration: "Ramp duration (min)",
      barsPerChange: "Bars per tempo change",
      rampProgress: "Speed Loop ramp progress",
      rampProgressHeading: "RAMP PROGRESS",
      rampHint: "Each phrase is {count} {unit} long. Tempo changes at its start.",
      endurancePractice: "ENDURANCE PRACTICE",
      enduranceTitle: "Endurance training",
      enduranceDescription: "Set a tempo above, then alternate focused practice intervals with timed rests.",
      workoutSettings: "Workout settings",
      practiceDurationSeconds: "Practice duration (sec)",
      restDurationSeconds: "Rest duration (sec)",
      numberOfSessions: "Number of sessions",
      workoutProgress: "Workout progress",
      endurancePracticeStatus: "Session {current} of {total} · Practice",
      enduranceRestStatus: "Session {current} of {total} · Rest",
      endurancePracticeNow: "PRACTICE!",
      enduranceRestNow: "REST",
      enduranceComplete: "Endurance workout complete",
      barUnit: "bar",
      barsUnit: "bars",
      makeItYours: "MAKE IT YOURS",
      practiceSettings: "Practice settings",
      stopToChange: "Stop playback to change settings.",
      meterSession: "Meter & session",
      beatsPerBar: "Beats per bar",
      practiceTimer: "Practice timer",
      durationMinutes: "Duration (minutes)",
      countIn: "Count-in",
      countInBeats: "Count-in beats",
      soundDisplay: "Sound & display",
      clickSound: "Click sound",
      toneSoft: "Soft",
      toneClassic: "Classic",
      toneBright: "Bright",
      subdivision: "Subdivision",
      quarterNotes: "Quarter notes",
      eighthNotes: "Eighth notes",
      sixteenthNotes: "Sixteenth notes",
      accentPattern: "Accent pattern",
      downbeat: "First beat only",
      backbeat: "Even beats (2, 4, …)",
      everyBeat: "Every beat",
      noAccents: "No accents",
      volume: "Volume",
      metronomeVolume: "Metronome volume",
      keepScreenAwake: "Keep screen awake",
      recentPractice: "Recent practice",
      historyEmpty: "Completed sessions will appear here on this device.",
      clearHistory: "Clear history",
      historyEntry: "{mode} · {start} → {end} BPM",
      interrupted: "interrupted",
      screenLockUnsupported: "Screen wake lock is not supported by this browser.",
      screenMayDim: "Screen may dim while the metronome continues.",
      screenWillStayAwake: "Screen will stay awake during playback.",
      screenLockFailed: "Could not keep the screen awake. Playback will continue normally.",
      stopPlaybackToChangeMode: "Stop playback to change mode",
      playbackControls: "Playback controls",
      tapResult: "Tap: {bpm} BPM",
      keepTapping: "Keep tapping…",
      audioUnsupported: "Audio is not supported in this browser. Try a current browser with Web Audio support.",
      audioStartFailed: "Audio couldn't start. Check browser audio permissions, then tap Start to try again.",
      countInStatus: "Count-in",
      countInRemaining: "Count-in: {count}",
      sessionInterrupted: "Session paused when the app left the screen. Tap Start to begin again.",
      rampTargetReached: "{bpm} BPM · target reached, holding",
      rampNextPhrase: "Next phrase {next} BPM",
      rampProgressText: "Next phrase {next} BPM",
      rampProgressDetail: "{percent}% complete · {remaining} · elapsed {time}",
      rampFinished: "target reached",
      timeLeft: "Time left {time}",
      enduranceTimeRemaining: "TIME REMAINING",
      elapsed: "Elapsed {time}",
      practiceComplete: "Practice time complete",
      appInitFailed: "Could not initialize the app.",
      bpmAccessible: "{bpm} beats per minute",
      hapticFeedback: "Haptic feedback",
      midiOutput: "MIDI clock output",
      customAccent: "Custom accents",
      accentBeatsLabel: "Accent beats",
      installApp: "Install app",
      exportHistory: "Export CSV",
      presets: "Presets",
      loadPreset: "Load",
      savePreset: "Save preset",
      deletePreset: "Delete",
      streak: "Practice streak",
      streakDays: "{days} day streak",
      totalPractice: "Total practice: {minutes} min",
      dailyGoal: "Daily goal (min)",
  };
  if (typeof module !== "undefined" && module.exports) module.exports = locale;
  if (typeof window !== "undefined") {
    window.MetronomeLocaleMessages ??= {};
    window.MetronomeLocaleMessages['en-US'] = locale;
  }
})();

;
(() => {
  "use strict";
  const locale = {
      pageTitle: "Metrônomo de prática — Encontre seu ritmo",
      appName: "Metrônomo de prática",
      tagline: "Encontre seu ritmo. Desenvolva seu andamento.",
      homeLabel: "Página inicial do metrônomo",
      language: "Idioma",
      theme: "Tema",
      themeSystem: "Sistema",
      themeDark: "Escuro",
      themeLight: "Claro",
      yourPulse: "SEU PULSO",
      beatIndicator: "Indicador de batida",
      beat: "Batida {current} de {total}",
      bar: "Compasso {current} de {total}",
      setYourPace: "DEFINA SEU RITMO",
      tempo: "Andamento",
      manualTempo: "Andamento manual",
      adjustTempo: "Ajustar andamento",
      decrease5: "Diminuir 5 BPM",
      decrease1: "Diminuir 1 BPM",
      increase1: "Aumentar 1 BPM",
      increase5: "Aumentar 5 BPM",
      tempoSlider: "Controle deslizante do andamento",
      keyboardHint: "↑/↓ ajustar · Shift + setas: ±5 · Espaço: iniciar/parar · T: marcar tempo",
      start: "Iniciar",
      stop: "Parar",
      tapTempo: "Toque para medir o andamento",
      mode: "Modo",
      metronome: "Metrônomo",
      speedLoop: "Aumento gradual do andamento",
      enduranceTraining: "Resistência",
      fixedTempo: "ANDAMENTO FIXO",
      metronomePractice: "Prática com metrônomo",
      metronomeDescription: "Defina o andamento acima e inicie uma batida constante. As opções de compasso, som, contagem e cronômetro ficam abaixo.",
      progressiveTempo: "ANDAMENTO PROGRESSIVO",
      speedLoopSetup: "Configuração do aumento gradual do andamento",
      speedLoopDescription: "Aumente o andamento em frases estruturadas. A mudança acontece somente no início de cada grupo de compassos selecionado.",
      rampSettings: "Configurações do aumento gradual",
      startBpm: "BPM inicial",
      speedLoopTempoContext: "Speed Loop: {start} → {target} BPM",
      targetBpm: "BPM desejado",
      rampDuration: "Duração do aumento (min)",
      barsPerChange: "Compassos por mudança",
      rampProgress: "Progresso do aumento gradual",
      rampProgressHeading: "PROGRESSO DO AUMENTO",
      rampHint: "Cada frase dura {count} {unit}. O andamento muda no início da frase.",
      endurancePractice: "TREINO DE RESISTÊNCIA",
      enduranceTitle: "Treino de resistência",
      enduranceDescription: "Defina o andamento acima e alterne intervalos de prática focada com pausas cronometradas.",
      workoutSettings: "Configurações do treino",
      practiceDurationSeconds: "Duração da prática (s)",
      restDurationSeconds: "Duração do descanso (s)",
      numberOfSessions: "Número de sessões",
      workoutProgress: "Progresso do treino",
      endurancePracticeStatus: "Sessão {current} de {total} · Prática",
      enduranceRestStatus: "Sessão {current} de {total} · Descanso",
      endurancePracticeNow: "PRATIQUE!",
      enduranceRestNow: "DESCANSE",
      enduranceComplete: "Treino de resistência concluído",
      barUnit: "compasso",
      barsUnit: "compassos",
      makeItYours: "PERSONALIZE",
      practiceSettings: "Configurações de prática",
      stopToChange: "Pare a reprodução para alterar as configurações.",
      meterSession: "Compasso e sessão de prática",
      beatsPerBar: "Batidas por compasso",
      practiceTimer: "Cronômetro de prática",
      durationMinutes: "Duração (minutos)",
      countIn: "Contagem inicial",
      countInBeats: "Batidas da contagem",
      soundDisplay: "Som e exibição",
      clickSound: "Som da batida",
      toneSoft: "Suave",
      toneClassic: "Clássico",
      toneBright: "Brilhante",
      subdivision: "Subdivisão",
      quarterNotes: "Semínimas",
      eighthNotes: "Colcheias",
      sixteenthNotes: "Semicolcheias",
      accentPattern: "Padrão de acentuação",
      downbeat: "Acento no primeiro tempo",
      backbeat: "Acentos nos tempos pares (2, 4…)",
      everyBeat: "Todas as batidas",
      noAccents: "Sem acentos",
      volume: "Volume",
      metronomeVolume: "Volume do metrônomo",
      keepScreenAwake: "Manter tela ativa",
      recentPractice: "Práticas recentes",
      historyEmpty: "As sessões concluídas aparecerão aqui neste dispositivo.",
      clearHistory: "Limpar histórico",
      historyEntry: "{mode} · {start} → {end} BPM",
      interrupted: "interrompida",
      screenLockUnsupported: "Este navegador não oferece suporte para manter a tela ativa.",
      screenMayDim: "A tela pode apagar enquanto o metrônomo continua.",
      screenWillStayAwake: "A tela permanecerá ativa durante a reprodução.",
      screenLockFailed: "Não foi possível manter a tela ativa. A reprodução continuará normalmente.",
      stopPlaybackToChangeMode: "Pare a reprodução para mudar de modo",
      playbackControls: "Controles de reprodução",
      tapResult: "Andamento medido: {bpm} BPM",
      keepTapping: "Continue marcando…",
      audioUnsupported: "Este navegador não oferece suporte a áudio. Experimente um navegador atualizado com Web Audio.",
      audioStartFailed: "Não foi possível iniciar o áudio. Verifique as permissões do navegador e toque em Iniciar novamente.",
      countInStatus: "Contagem inicial",
      countInRemaining: "Contagem: {count}",
      sessionInterrupted: "Sessão pausada ao sair da tela. Toque em Iniciar para começar novamente.",
      rampTargetReached: "{bpm} BPM · meta alcançada, mantendo",
      rampNextPhrase: "Próxima frase: {next} BPM",
      rampProgressText: "Próxima frase: {next} BPM",
      rampProgressDetail: "{percent}% concluído · {remaining} · decorrido {time}",
      rampFinished: "meta alcançada",
      timeLeft: "Tempo restante {time}",
      enduranceTimeRemaining: "TEMPO RESTANTE",
      elapsed: "Decorrido {time}",
      practiceComplete: "Tempo de prática concluído",
      appInitFailed: "Não foi possível iniciar o aplicativo.",
      bpmAccessible: "{bpm} batidas por minuto",
      hapticFeedback: "Haptic feedback",
      midiOutput: "MIDI clock output",
      customAccent: "Custom accents",
      accentBeatsLabel: "Accent beats",
      installApp: "Install app",
      exportHistory: "Export CSV",
      presets: "Presets",
      loadPreset: "Load",
      savePreset: "Save preset",
      deletePreset: "Delete",
      streak: "Practice streak",
      streakDays: "{days} day streak",
      totalPractice: "Total practice: {minutes} min",
      dailyGoal: "Daily goal (min)",
  };
  if (typeof module !== "undefined" && module.exports) module.exports = locale;
  if (typeof window !== "undefined") {
    window.MetronomeLocaleMessages ??= {};
    window.MetronomeLocaleMessages['pt-BR'] = locale;
  }
})();

;
(() => {
  "use strict";
  const locale = {
      pageTitle: "Metrónomo de práctica — Encuentra tu ritmo",
      appName: "Metrónomo de práctica",
      tagline: "Encuentra tu ritmo. Desarrolla tu tempo.",
      homeLabel: "Inicio del metrónomo de práctica",
      language: "Idioma",
      theme: "Tema",
      themeSystem: "Sistema",
      themeDark: "Oscuro",
      themeLight: "Claro",
      yourPulse: "TU PULSO",
      beatIndicator: "Indicador de pulsos",
      beat: "Pulso {current} de {total}",
      bar: "Compás {current} de {total}",
      setYourPace: "MARCA TU RITMO",
      tempo: "Tempo",
      manualTempo: "Tempo manual",
      adjustTempo: "Ajustar tempo",
      decrease5: "Reducir 5 BPM",
      decrease1: "Reducir 1 BPM",
      increase1: "Aumentar 1 BPM",
      increase5: "Aumentar 5 BPM",
      tempoSlider: "Control deslizante del tempo",
      keyboardHint: "↑/↓ ajustar · Shift + flechas: ±5 · Espacio: iniciar/parar · T: marcar tempo",
      start: "Iniciar",
      stop: "Parar",
      tapTempo: "Toca para medir el tempo",
      mode: "Modo",
      metronome: "Metrónomo",
      speedLoop: "Subida gradual del tempo",
      enduranceTraining: "Resistencia",
      fixedTempo: "TEMPO FIJO",
      metronomePractice: "Práctica con metrónomo",
      metronomeDescription: "Ajusta el tempo arriba e inicia un pulso constante. Abajo están las opciones de compás, sonido, cuenta inicial y temporizador.",
      progressiveTempo: "TEMPO PROGRESIVO",
      speedLoopSetup: "Configurar la subida gradual del tempo",
      speedLoopDescription: "Aumenta el tempo en frases estructuradas. Solo cambia al comienzo de cada grupo de compases seleccionado.",
      rampSettings: "Ajustes de subida gradual",
      startBpm: "BPM inicial",
      speedLoopTempoContext: "Speed Loop: {start} → {target} BPM",
      targetBpm: "BPM objetivo",
      rampDuration: "Duración de progresión (min)",
      barsPerChange: "Compases por cambio",
      rampProgress: "Progreso de aceleración gradual",
      rampProgressHeading: "PROGRESO DEL AUMENTO",
      rampHint: "Cada frase dura {count} {unit}. El tempo cambia al comienzo de la frase.",
      endurancePractice: "PRÁCTICA DE RESISTENCIA",
      enduranceTitle: "Entrenamiento de resistencia",
      enduranceDescription: "Define el tempo arriba y alterna intervalos de práctica concentrada con descansos cronometrados.",
      workoutSettings: "Ajustes del entrenamiento",
      practiceDurationSeconds: "Duración de práctica (s)",
      restDurationSeconds: "Duración del descanso (s)",
      numberOfSessions: "Número de sesiones",
      workoutProgress: "Progreso del entrenamiento",
      endurancePracticeStatus: "Sesión {current} de {total} · Práctica",
      enduranceRestStatus: "Sesión {current} de {total} · Descanso",
      endurancePracticeNow: "¡PRACTICA!",
      enduranceRestNow: "DESCANSA",
      enduranceComplete: "Entrenamiento de resistencia completado",
      barUnit: "compás",
      barsUnit: "compases",
      makeItYours: "PERSONALÍZALO",
      practiceSettings: "Ajustes de práctica",
      stopToChange: "Detén la reproducción para cambiar los ajustes.",
      meterSession: "Compás y sesión de práctica",
      beatsPerBar: "Pulsos por compás",
      practiceTimer: "Temporizador de práctica",
      durationMinutes: "Duración (minutos)",
      countIn: "Cuenta previa",
      countInBeats: "Pulsos de la cuenta previa",
      soundDisplay: "Sonido y pantalla",
      clickSound: "Sonido del pulso",
      toneSoft: "Suave",
      toneClassic: "Clásico",
      toneBright: "Brillante",
      subdivision: "Subdivisión",
      quarterNotes: "Negras",
      eighthNotes: "Corcheas",
      sixteenthNotes: "Semicorcheas",
      accentPattern: "Patrón de acentos",
      downbeat: "Acento en el primer pulso",
      backbeat: "Acentos en los pulsos pares (2, 4…)",
      everyBeat: "Cada pulso",
      noAccents: "Sin acentos",
      volume: "Volumen",
      metronomeVolume: "Volumen del metrónomo",
      keepScreenAwake: "Mantener pantalla activa",
      recentPractice: "Prácticas recientes",
      historyEmpty: "Las sesiones completadas aparecerán aquí en este dispositivo.",
      clearHistory: "Borrar historial",
      historyEntry: "{mode} · {start} → {end} BPM",
      interrupted: "interrumpida",
      screenLockUnsupported: "Este navegador no permite mantener la pantalla activa.",
      screenMayDim: "La pantalla puede atenuarse mientras continúa el metrónomo.",
      screenWillStayAwake: "La pantalla permanecerá activa durante la reproducción.",
      screenLockFailed: "No se pudo mantener activa la pantalla. La reproducción continuará normalmente.",
      stopPlaybackToChangeMode: "Detén la reproducción para cambiar de modo",
      playbackControls: "Controles de reproducción",
      tapResult: "Tempo medido: {bpm} BPM",
      keepTapping: "Sigue marcando…",
      audioUnsupported: "Este navegador no admite audio. Prueba un navegador actualizado compatible con Web Audio.",
      audioStartFailed: "No se pudo iniciar el audio. Revisa los permisos del navegador y vuelve a tocar Iniciar.",
      countInStatus: "Cuenta inicial",
      countInRemaining: "Cuenta: {count}",
      sessionInterrupted: "La sesión se pausó al salir de la pantalla. Toca Iniciar para comenzar de nuevo.",
      rampTargetReached: "{bpm} BPM · objetivo alcanzado, manteniendo",
      rampNextPhrase: "Siguiente frase {next} BPM",
      rampProgressText: "Siguiente frase {next} BPM",
      rampProgressDetail: "{percent}% completado · {remaining} · transcurrido {time}",
      rampFinished: "objetivo alcanzado",
      timeLeft: "Tiempo restante {time}",
      enduranceTimeRemaining: "TIEMPO RESTANTE",
      elapsed: "Transcurrido {time}",
      practiceComplete: "Práctica completada",
      appInitFailed: "No se pudo iniciar la aplicación.",
      bpmAccessible: "{bpm} pulsos por minuto",
      hapticFeedback: "Haptic feedback",
      midiOutput: "MIDI clock output",
      customAccent: "Custom accents",
      accentBeatsLabel: "Accent beats",
      installApp: "Install app",
      exportHistory: "Export CSV",
      presets: "Presets",
      loadPreset: "Load",
      savePreset: "Save preset",
      deletePreset: "Delete",
      streak: "Practice streak",
      streakDays: "{days} day streak",
      totalPractice: "Total practice: {minutes} min",
      dailyGoal: "Daily goal (min)",
  };
  if (typeof module !== "undefined" && module.exports) module.exports = locale;
  if (typeof window !== "undefined") {
    window.MetronomeLocaleMessages ??= {};
    window.MetronomeLocaleMessages['es'] = locale;
  }
})();

;
(() => {
  "use strict";
  const locale = {
      pageTitle: "Metronomo per esercitarsi — Trova il tuo ritmo",
      appName: "Metronomo per esercitarsi",
      tagline: "Trova il tuo ritmo. Costruisci il tuo tempo.",
      homeLabel: "Pagina iniziale del metronomo",
      language: "Lingua",
      theme: "Tema",
      themeSystem: "Sistema",
      themeDark: "Scuro",
      themeLight: "Chiaro",
      yourPulse: "IL TUO RITMO",
      beatIndicator: "Indicatore delle battute",
      beat: "Battuta {current} di {total}",
      bar: "Battuta {current} di {total}",
      setYourPace: "IMPOSTA IL TUO TEMPO",
      tempo: "Tempo",
      manualTempo: "Tempo manuale",
      adjustTempo: "Regola il tempo",
      decrease5: "Riduci di 5 BPM",
      decrease1: "Riduci di 1 BPM",
      increase1: "Aumenta di 1 BPM",
      increase5: "Aumenta di 5 BPM",
      tempoSlider: "Cursore del tempo",
      keyboardHint: "↑/↓ regola · Shift + frecce: ±5 · Spazio: avvia/ferma · T: tocca",
      start: "Avvia",
      stop: "Ferma",
      tapTempo: "Tocca per misurare il tempo",
      mode: "Modalità",
      metronome: "Metronomo",
      speedLoop: "Aumento graduale del tempo",
      enduranceTraining: "Resistenza",
      fixedTempo: "TEMPO FISSO",
      metronomePractice: "Esercizio con metronomo",
      metronomeDescription: "Imposta il tempo sopra e avvia un battito regolare. Sotto trovi le opzioni di misura, suono, conteggio iniziale e timer.",
      progressiveTempo: "TEMPO PROGRESSIVO",
      speedLoopSetup: "Impostazioni dell'aumento graduale del tempo",
      speedLoopDescription: "Aumenta il tempo con frasi strutturate. Il cambio avviene solo all'inizio di ogni gruppo di battute selezionato.",
      rampSettings: "Impostazioni dell'aumento graduale",
      startBpm: "BPM iniziali",
      speedLoopTempoContext: "Speed Loop: {start} → {target} BPM",
      targetBpm: "BPM obiettivo",
      rampDuration: "Durata progressione (min)",
      barsPerChange: "Battute prima di cambiare tempo",
      rampProgress: "Avanzamento accelerazione graduale",
      rampProgressHeading: "PROGRESSO DEL RAMP",
      rampHint: "Ogni frase dura {count} {unit}. Il tempo cambia all'inizio della frase.",
      endurancePractice: "ALLENAMENTO DI RESISTENZA",
      enduranceTitle: "Allenamento di resistenza",
      enduranceDescription: "Imposta il tempo sopra e alterna intervalli di pratica concentrata a pause cronometrate.",
      workoutSettings: "Impostazioni allenamento",
      practiceDurationSeconds: "Durata pratica (s)",
      restDurationSeconds: "Durata pausa (s)",
      numberOfSessions: "Numero di sessioni",
      workoutProgress: "Avanzamento allenamento",
      endurancePracticeStatus: "Sessione {current} di {total} · Pratica",
      enduranceRestStatus: "Sessione {current} di {total} · Pausa",
      endurancePracticeNow: "ALLENATI!",
      enduranceRestNow: "RIPOSA",
      enduranceComplete: "Allenamento di resistenza completato",
      barUnit: "battuta",
      barsUnit: "battute",
      makeItYours: "PERSONALIZZA",
      practiceSettings: "Impostazioni esercizio",
      stopToChange: "Ferma la riproduzione per modificare le impostazioni.",
      meterSession: "Metro e sessione di esercizio",
      beatsPerBar: "Battiti per battuta",
      practiceTimer: "Timer esercizio",
      durationMinutes: "Durata (minuti)",
      countIn: "Conteggio iniziale",
      countInBeats: "Battiti del conteggio iniziale",
      soundDisplay: "Suono e visualizzazione",
      clickSound: "Suono del clic",
      toneSoft: "Morbido",
      toneClassic: "Classico",
      toneBright: "Brillante",
      subdivision: "Suddivisione",
      quarterNotes: "Semiminime",
      eighthNotes: "Crome",
      sixteenthNotes: "Semicrome",
      accentPattern: "Schema degli accenti",
      downbeat: "Accento sul primo battito",
      backbeat: "Accenti sui battiti pari (2, 4…)",
      everyBeat: "Ogni battito",
      noAccents: "Senza accenti",
      volume: "Volume",
      metronomeVolume: "Volume del metronomo",
      keepScreenAwake: "Mantieni schermo attivo",
      recentPractice: "Esercizi recenti",
      historyEmpty: "Le sessioni completate appariranno qui su questo dispositivo.",
      clearHistory: "Cancella cronologia",
      historyEntry: "{mode} · {start} → {end} BPM",
      interrupted: "interrotta",
      screenLockUnsupported: "Questo browser non supporta il blocco dello schermo attivo.",
      screenMayDim: "Lo schermo potrebbe oscurarsi mentre il metronomo continua.",
      screenWillStayAwake: "Lo schermo resterà attivo durante la riproduzione.",
      screenLockFailed: "Impossibile mantenere lo schermo attivo. La riproduzione continuerà normalmente.",
      stopPlaybackToChangeMode: "Ferma la riproduzione per cambiare modalità",
      playbackControls: "Controlli di riproduzione",
      tapResult: "Tempo rilevato: {bpm} BPM",
      keepTapping: "Continua a toccare…",
      audioUnsupported: "L'audio non è supportato da questo browser. Prova un browser aggiornato con Web Audio.",
      audioStartFailed: "Impossibile avviare l'audio. Controlla i permessi del browser e tocca di nuovo Avvia.",
      countInStatus: "Conteggio iniziale",
      countInRemaining: "Conteggio: {count}",
      sessionInterrupted: "Sessione sospesa quando l'app è uscita dallo schermo. Tocca Avvia per ricominciare.",
      rampTargetReached: "{bpm} BPM · obiettivo raggiunto, mantenimento",
      rampNextPhrase: "Prossima frase {next} BPM",
      rampProgressText: "Prossima frase {next} BPM",
      rampProgressDetail: "{percent}% completato · {remaining} · trascorso {time}",
      rampFinished: "obiettivo raggiunto",
      timeLeft: "Tempo rimanente {time}",
      enduranceTimeRemaining: "TEMPO RIMANENTE",
      elapsed: "Trascorso {time}",
      practiceComplete: "Esercizio completato",
      appInitFailed: "Impossibile inizializzare l'applicazione.",
      bpmAccessible: "{bpm} battiti al minuto",
      hapticFeedback: "Haptic feedback",
      midiOutput: "MIDI clock output",
      customAccent: "Custom accents",
      accentBeatsLabel: "Accent beats",
      installApp: "Install app",
      exportHistory: "Export CSV",
      presets: "Presets",
      loadPreset: "Load",
      savePreset: "Save preset",
      deletePreset: "Delete",
      streak: "Practice streak",
      streakDays: "{days} day streak",
      totalPractice: "Total practice: {minutes} min",
      dailyGoal: "Daily goal (min)",
  };
  if (typeof module !== "undefined" && module.exports) module.exports = locale;
  if (typeof window !== "undefined") {
    window.MetronomeLocaleMessages ??= {};
    window.MetronomeLocaleMessages['it'] = locale;
  }
})();

;
(() => {
  "use strict";
  const locale = {
      pageTitle: "Métronome d’entraînement — Trouvez votre rythme",
      appName: "Métronome d’entraînement",
      tagline: "Trouvez votre rythme. Développez votre tempo.",
      homeLabel: "Accueil du métronome",
      language: "Langue",
      theme: "Thème",
      themeSystem: "Système",
      themeDark: "Sombre",
      themeLight: "Clair",
      yourPulse: "VOTRE RYTHME",
      beatIndicator: "Indicateur de temps",
      beat: "Temps {current} sur {total}",
      bar: "Mesure {current} sur {total}",
      setYourPace: "RÉGLEZ VOTRE TEMPO",
      tempo: "Tempo",
      manualTempo: "Tempo manuel",
      adjustTempo: "Régler le tempo",
      decrease5: "Diminuer de 5 BPM",
      decrease1: "Diminuer de 1 BPM",
      increase1: "Augmenter de 1 BPM",
      increase5: "Augmenter de 5 BPM",
      tempoSlider: "Curseur de tempo",
      keyboardHint: "↑/↓ régler · Maj + flèches : ±5 · Espace : démarrer/arrêter · T : taper",
      start: "Démarrer",
      stop: "Arrêter",
      tapTempo: "Taper le tempo",
      mode: "Mode",
      metronome: "Métronome",
      speedLoop: "Augmentation progressive du tempo",
      enduranceTraining: "Endurance",
      fixedTempo: "TEMPO FIXE",
      metronomePractice: "Exercice au métronome",
      metronomeDescription: "Réglez le tempo ci-dessus et lancez un battement régulier. Les options de mesure, de son, de décompte et de minuterie sont ci-dessous.",
      progressiveTempo: "TEMPO PROGRESSIF",
      speedLoopSetup: "Réglages de l’augmentation progressive du tempo",
      speedLoopDescription: "Augmentez le tempo par phrases structurées. Il change uniquement au début de chaque groupe de mesures sélectionné.",
      rampSettings: "Réglages de la progression",
      startBpm: "BPM de départ",
      speedLoopTempoContext: "Boucle de vitesse : {start} → {target} BPM",
      targetBpm: "BPM cible",
      rampDuration: "Durée de progression (min)",
      barsPerChange: "Mesures avant le changement de tempo",
      rampProgress: "Progression de l’accélération",
      rampProgressHeading: "PROGRESSION",
      rampHint: "Chaque phrase dure {count} {unit}. Le tempo change au début de la phrase.",
      endurancePractice: "ENTRAÎNEMENT D’ENDURANCE",
      enduranceTitle: "Entraînement d’endurance",
      enduranceDescription: "Réglez le tempo ci-dessus, puis alternez des périodes de pratique concentrée et des pauses chronométrées.",
      workoutSettings: "Réglages de l’entraînement",
      practiceDurationSeconds: "Durée de pratique (s)",
      restDurationSeconds: "Durée de repos (s)",
      numberOfSessions: "Nombre de séances",
      workoutProgress: "Progression de l’entraînement",
      endurancePracticeStatus: "Séance {current} sur {total} · Pratique",
      enduranceRestStatus: "Séance {current} sur {total} · Repos",
      endurancePracticeNow: "PRATIQUEZ !",
      enduranceRestNow: "REPOS",
      enduranceComplete: "Entraînement d’endurance terminé",
      barUnit: "mesure",
      barsUnit: "mesures",
      makeItYours: "PERSONNALISEZ",
      practiceSettings: "Réglages d’entraînement",
      stopToChange: "Arrêtez la lecture pour modifier les réglages.",
      meterSession: "Mesure et session d’entraînement",
      beatsPerBar: "Temps par mesure",
      practiceTimer: "Minuterie d’entraînement",
      durationMinutes: "Durée (minutes)",
      countIn: "Décompte",
      countInBeats: "Temps du décompte initial",
      soundDisplay: "Son et affichage",
      clickSound: "Son du clic",
      toneSoft: "Doux",
      toneClassic: "Classique",
      toneBright: "Vif",
      subdivision: "Subdivision",
      quarterNotes: "Noires",
      eighthNotes: "Croches",
      sixteenthNotes: "Doubles croches",
      accentPattern: "Motif d’accentuation",
      downbeat: "Accent sur le premier temps",
      backbeat: "Accents sur les temps pairs (2, 4…)",
      everyBeat: "Chaque temps",
      noAccents: "Sans accents",
      volume: "Volume",
      metronomeVolume: "Volume du métronome",
      keepScreenAwake: "Garder l’écran allumé",
      recentPractice: "Entraînements récents",
      historyEmpty: "Les sessions terminées apparaîtront ici sur cet appareil.",
      clearHistory: "Effacer l’historique",
      historyEntry: "{mode} · {start} → {end} BPM",
      interrupted: "interrompue",
      screenLockUnsupported: "Ce navigateur ne permet pas de garder l’écran allumé.",
      screenMayDim: "L’écran peut s’éteindre pendant que le métronome continue.",
      screenWillStayAwake: "L’écran restera allumé pendant la lecture.",
      screenLockFailed: "Impossible de garder l’écran allumé. La lecture continuera normalement.",
      stopPlaybackToChangeMode: "Arrêtez la lecture pour changer de mode",
      playbackControls: "Commandes de lecture",
      tapResult: "Tempo mesuré : {bpm} BPM",
      keepTapping: "Continuez à taper…",
      audioUnsupported: "Le son n’est pas pris en charge par ce navigateur. Essayez un navigateur récent compatible avec Web Audio.",
      audioStartFailed: "Impossible de démarrer le son. Vérifiez les autorisations du navigateur, puis appuyez de nouveau sur Démarrer.",
      countInStatus: "Décompte",
      countInRemaining: "Décompte : {count}",
      sessionInterrupted: "Session mise en pause lorsque l’application a quitté l’écran. Appuyez sur Démarrer pour recommencer.",
      rampTargetReached: "{bpm} BPM · objectif atteint, maintien",
      rampNextPhrase: "Prochaine phrase : {next} BPM",
      rampProgressText: "Prochaine phrase : {next} BPM",
      rampProgressDetail: "{percent}% terminé · {remaining} · écoulé {time}",
      rampFinished: "objectif atteint",
      timeLeft: "Temps restant {time}",
      enduranceTimeRemaining: "TEMPS RESTANT",
      elapsed: "Écoulé {time}",
      practiceComplete: "Entraînement terminé",
      appInitFailed: "Impossible d’initialiser l’application.",
      bpmAccessible: "{bpm} battements par minute",
      hapticFeedback: "Haptic feedback",
      midiOutput: "MIDI clock output",
      customAccent: "Custom accents",
      accentBeatsLabel: "Accent beats",
      installApp: "Install app",
      exportHistory: "Export CSV",
      presets: "Presets",
      loadPreset: "Load",
      savePreset: "Save preset",
      deletePreset: "Delete",
      streak: "Practice streak",
      streakDays: "{days} day streak",
      totalPractice: "Total practice: {minutes} min",
      dailyGoal: "Daily goal (min)",
  };
  if (typeof module !== "undefined" && module.exports) module.exports = locale;
  if (typeof window !== "undefined") {
    window.MetronomeLocaleMessages ??= {};
    window.MetronomeLocaleMessages['fr'] = locale;
  }
})();

;
(() => {
  "use strict";
  const locale = {
      pageTitle: "Übungsmetronom — Finde deinen Rhythmus",
      appName: "Übungsmetronom",
      tagline: "Finde deinen Rhythmus. Entwickle dein Tempo.",
      homeLabel: "Startseite des Übungsmetronoms",
      language: "Sprache",
      theme: "Design",
      themeSystem: "System",
      themeDark: "Dunkel",
      themeLight: "Hell",
      yourPulse: "DEIN PULS",
      beatIndicator: "Taktschlaganzeige",
      beat: "Schlag {current} von {total}",
      bar: "Takt {current} von {total}",
      setYourPace: "TEMPO FESTLEGEN",
      tempo: "Tempo",
      manualTempo: "Manuelles Tempo",
      adjustTempo: "Tempo anpassen",
      decrease5: "5 BPM verringern",
      decrease1: "1 BPM verringern",
      increase1: "1 BPM erhöhen",
      increase5: "5 BPM erhöhen",
      tempoSlider: "Tempo-Schieberegler",
      keyboardHint: "↑/↓ anpassen · Umschalt + Pfeile: ±5 · Leertaste: Start/Stopp · T: tippen",
      start: "Start",
      stop: "Stopp",
      tapTempo: "Tippen, um das Tempo zu messen",
      mode: "Modus",
      metronome: "Metronom",
      speedLoop: "Tempo schrittweise steigern",
      enduranceTraining: "Ausdauer",
      fixedTempo: "FESTES TEMPO",
      metronomePractice: "Metronom-Übung",
      metronomeDescription: "Stelle oben das Tempo ein und starte einen gleichmäßigen Takt. Taktart, Klang, Einzählen und Timer findest du unten.",
      progressiveTempo: "STEIGENDES TEMPO",
      speedLoopSetup: "Einstellungen zur schrittweisen Temposteigerung",
      speedLoopDescription: "Steigere das Tempo in klar gegliederten Phrasen. Es ändert sich nur am Anfang der ausgewählten Taktgruppe.",
      rampSettings: "Temposteigerung",
      startBpm: "Start-BPM",
      speedLoopTempoContext: "Speed Loop: {start} → {target} BPM",
      targetBpm: "Ziel-BPM",
      rampDuration: "Dauer des Aufbaus (Min.)",
      barsPerChange: "Takte pro Tempowechsel",
      rampProgress: "Fortschritt des Tempoaufbaus",
      rampProgressHeading: "TEMPOSTEIGERUNG",
      rampHint: "Jede Phrase dauert {count} {unit}. Das Tempo ändert sich am Anfang der Phrase.",
      endurancePractice: "AUSDAUERTRAINING",
      enduranceTitle: "Ausdauertraining",
      enduranceDescription: "Lege oben das Tempo fest und wechsle zwischen konzentrierten Übungsintervallen und Pausen.",
      workoutSettings: "Trainingseinstellungen",
      practiceDurationSeconds: "Übungsdauer (Sek.)",
      restDurationSeconds: "Pausendauer (Sek.)",
      numberOfSessions: "Anzahl der Einheiten",
      workoutProgress: "Trainingsfortschritt",
      endurancePracticeStatus: "Einheit {current} von {total} · Üben",
      enduranceRestStatus: "Einheit {current} von {total} · Pause",
      endurancePracticeNow: "ÜBEN!",
      enduranceRestNow: "PAUSE",
      enduranceComplete: "Ausdauertraining abgeschlossen",
      barUnit: "Takt",
      barsUnit: "Takte",
      makeItYours: "ANPASSEN",
      practiceSettings: "Übungseinstellungen",
      stopToChange: "Stoppe die Wiedergabe, um Einstellungen zu ändern.",
      meterSession: "Taktart & Übungseinheit",
      beatsPerBar: "Schläge pro Takt",
      practiceTimer: "Übungstimer",
      durationMinutes: "Dauer (Minuten)",
      countIn: "Einzählen",
      countInBeats: "Einzähl-Schläge",
      soundDisplay: "Klang & Anzeige",
      clickSound: "Klickklang",
      toneSoft: "Sanft",
      toneClassic: "Klassisch",
      toneBright: "Hell",
      subdivision: "Unterteilung",
      quarterNotes: "Viertelnoten",
      eighthNotes: "Achtelnoten",
      sixteenthNotes: "Sechzehntelnoten",
      accentPattern: "Betonungsmuster",
      downbeat: "Betonung auf Schlag 1",
      backbeat: "Betonung auf den geraden Schlägen (2, 4 …)",
      everyBeat: "Jeder Schlag",
      noAccents: "Keine Betonung",
      volume: "Lautstärke",
      metronomeVolume: "Metronomlautstärke",
      keepScreenAwake: "Bildschirm eingeschaltet lassen",
      recentPractice: "Letzte Übungen",
      historyEmpty: "Abgeschlossene Sitzungen erscheinen hier auf diesem Gerät.",
      clearHistory: "Verlauf löschen",
      historyEntry: "{mode} · {start} → {end} BPM",
      interrupted: "unterbrochen",
      screenLockUnsupported: "Dieser Browser unterstützt das Aktivhalten des Bildschirms nicht.",
      screenMayDim: "Der Bildschirm kann dunkel werden, während das Metronom weiterläuft.",
      screenWillStayAwake: "Der Bildschirm bleibt während der Wiedergabe eingeschaltet.",
      screenLockFailed: "Der Bildschirm konnte nicht aktiv gehalten werden. Die Wiedergabe läuft normal weiter.",
      stopPlaybackToChangeMode: "Stoppe die Wiedergabe, um den Modus zu wechseln",
      playbackControls: "Wiedergabesteuerung",
      tapResult: "Ermitteltes Tempo: {bpm} BPM",
      keepTapping: "Weiter tippen…",
      audioUnsupported: "Dieser Browser unterstützt keine Audiowiedergabe. Verwende einen aktuellen Browser mit Web Audio.",
      audioStartFailed: "Audio konnte nicht gestartet werden. Prüfe die Browserberechtigungen und tippe erneut auf Start.",
      countInStatus: "Einzählen",
      countInRemaining: "Einzählen: {count}",
      sessionInterrupted: "Sitzung pausiert, als die App nicht mehr angezeigt wurde. Tippe auf Start, um neu zu beginnen.",
      rampTargetReached: "{bpm} BPM · Ziel erreicht, Tempo wird gehalten",
      rampNextPhrase: "Nächste Phrase {next} BPM",
      rampProgressText: "Nächste Phrase {next} BPM",
      rampProgressDetail: "{percent}% geschafft · {remaining} · vergangen {time}",
      rampFinished: "Ziel erreicht",
      timeLeft: "Verbleibend {time}",
      enduranceTimeRemaining: "VERBLEIBENDE ZEIT",
      elapsed: "Vergangen {time}",
      practiceComplete: "Übungszeit beendet",
      appInitFailed: "Die App konnte nicht gestartet werden.",
      bpmAccessible: "{bpm} Schläge pro Minute",
      hapticFeedback: "Haptic feedback",
      midiOutput: "MIDI clock output",
      customAccent: "Custom accents",
      accentBeatsLabel: "Accent beats",
      installApp: "Install app",
      exportHistory: "Export CSV",
      presets: "Presets",
      loadPreset: "Load",
      savePreset: "Save preset",
      deletePreset: "Delete",
      streak: "Practice streak",
      streakDays: "{days} day streak",
      totalPractice: "Total practice: {minutes} min",
      dailyGoal: "Daily goal (min)",
  };
  if (typeof module !== "undefined" && module.exports) module.exports = locale;
  if (typeof window !== "undefined") {
    window.MetronomeLocaleMessages ??= {};
    window.MetronomeLocaleMessages['de'] = locale;
  }
})();

;
(() => {
  "use strict";
  const locale = {
      pageTitle: "練習用メトロノーム — リズムを見つけよう",
      appName: "練習用メトロノーム",
      tagline: "リズムを見つけて、テンポを磨こう。",
      homeLabel: "メトロノームのホーム",
      language: "言語",
      theme: "テーマ",
      themeSystem: "システム",
      themeDark: "ダーク",
      themeLight: "ライト",
      yourPulse: "あなたのリズム",
      beatIndicator: "拍インジケーター",
      beat: "{total}拍中 {current}拍目",
      bar: "{total}小節中 {current}小節目",
      setYourPace: "テンポを設定",
      tempo: "テンポ",
      manualTempo: "手動テンポ",
      adjustTempo: "テンポを調整",
      decrease5: "テンポを5 BPM下げる",
      decrease1: "テンポを1 BPM下げる",
      increase1: "テンポを1 BPM上げる",
      increase5: "テンポを5 BPM上げる",
      tempoSlider: "テンポスライダー",
      keyboardHint: "↑/↓ 調整 · Shift + 矢印: ±5 · Space: 開始/停止 · T: タップ",
      start: "開始",
      stop: "停止",
      tapTempo: "タップしてテンポを測定",
      mode: "モード",
      metronome: "メトロノーム",
      speedLoop: "段階的なテンポアップ",
      enduranceTraining: "持久力",
      fixedTempo: "一定のテンポ",
      metronomePractice: "メトロノーム練習",
      metronomeDescription: "上でテンポを設定して、一定の拍を開始します。拍子、音、カウントイン、タイマーは下で設定できます。",
      progressiveTempo: "段階的なテンポ",
      speedLoopSetup: "段階的なテンポアップの設定",
      speedLoopDescription: "決めたフレーズごとにテンポを上げます。テンポが変わるのは、選択した小節数のまとまりの先頭だけです。",
      rampSettings: "テンポアップの設定",
      startBpm: "開始 BPM",
      speedLoopTempoContext: "スピードループ: {start} → {target} BPM",
      targetBpm: "目標 BPM",
      rampDuration: "加速時間（分）",
      barsPerChange: "何小節ごとにテンポを変更するか",
      rampProgress: "加速の進行状況",
      rampProgressHeading: "テンポ上昇の進行状況",
      rampHint: "1フレーズは{count}{unit}です。テンポは各フレーズの最初に変わります。",
      endurancePractice: "持久力トレーニング",
      enduranceTitle: "持久力トレーニング",
      enduranceDescription: "上でテンポを設定し、集中練習と時間指定の休憩を交互に行います。",
      workoutSettings: "トレーニング設定",
      practiceDurationSeconds: "練習時間（秒）",
      restDurationSeconds: "休憩時間（秒）",
      numberOfSessions: "セッション数",
      workoutProgress: "トレーニングの進行状況",
      endurancePracticeStatus: "{total} セッション中 {current} · 練習",
      enduranceRestStatus: "{total} セッション中 {current} · 休憩",
      endurancePracticeNow: "練習！",
      enduranceRestNow: "休憩",
      enduranceComplete: "持久力トレーニング完了",
      barUnit: "小節",
      barsUnit: "小節",
      makeItYours: "カスタマイズ",
      practiceSettings: "練習設定",
      stopToChange: "設定を変更するには再生を停止してください。",
      meterSession: "拍子と練習セッション",
      beatsPerBar: "1小節の拍数",
      practiceTimer: "練習タイマー",
      durationMinutes: "時間（分）",
      countIn: "開始前のカウント",
      countInBeats: "開始前に数える拍数",
      soundDisplay: "音と表示",
      clickSound: "クリック音",
      toneSoft: "ソフト",
      toneClassic: "クラシック",
      toneBright: "明るい",
      subdivision: "音符の細分化",
      quarterNotes: "4分音符",
      eighthNotes: "8分音符",
      sixteenthNotes: "16分音符",
      accentPattern: "アクセントパターン",
      downbeat: "1拍目を強調",
      backbeat: "偶数拍を強調（2、4…）",
      everyBeat: "すべての拍",
      noAccents: "アクセントなし",
      volume: "音量",
      metronomeVolume: "メトロノーム音量",
      keepScreenAwake: "画面をスリープさせない",
      recentPractice: "最近の練習",
      historyEmpty: "完了したセッションがこの端末に表示されます。",
      clearHistory: "履歴を消去",
      historyEntry: "{mode} · {start} → {end} BPM",
      interrupted: "中断",
      screenLockUnsupported: "このブラウザーは画面のスリープ防止に対応していません。",
      screenMayDim: "メトロノームの再生中に画面が暗くなる場合があります。",
      screenWillStayAwake: "再生中は画面がスリープしません。",
      screenLockFailed: "画面をスリープさせない設定にできませんでした。再生は通常どおり続きます。",
      stopPlaybackToChangeMode: "モードを変更するには再生を停止してください",
      playbackControls: "再生コントロール",
      tapResult: "計測テンポ: {bpm} BPM",
      keepTapping: "続けてタップしてください…",
      audioUnsupported: "このブラウザーはオーディオに対応していません。Web Audio対応の最新ブラウザーをお試しください。",
      audioStartFailed: "音声を開始できませんでした。ブラウザーの音声権限を確認して、もう一度開始してください。",
      countInStatus: "カウントイン",
      countInRemaining: "カウントイン: {count}",
      sessionInterrupted: "画面を離れたためセッションを一時停止しました。再開するには「開始」をタップしてください。",
      rampTargetReached: "{bpm} BPM · 目標に到達、維持中",
      rampNextPhrase: "次のフレーズ {next} BPM",
      rampProgressText: "次のフレーズ {next} BPM",
      rampProgressDetail: "{percent}% 完了 · {remaining} · 経過 {time}",
      rampFinished: "目標に到達",
      timeLeft: "残り時間 {time}",
      enduranceTimeRemaining: "残り時間",
      elapsed: "経過時間 {time}",
      practiceComplete: "練習時間が終了しました",
      appInitFailed: "アプリを起動できませんでした。",
      bpmAccessible: "毎分{bpm}拍",
      hapticFeedback: "Haptic feedback",
      midiOutput: "MIDI clock output",
      customAccent: "Custom accents",
      accentBeatsLabel: "Accent beats",
      installApp: "Install app",
      exportHistory: "Export CSV",
      presets: "Presets",
      loadPreset: "Load",
      savePreset: "Save preset",
      deletePreset: "Delete",
      streak: "Practice streak",
      streakDays: "{days} day streak",
      totalPractice: "Total practice: {minutes} min",
      dailyGoal: "Daily goal (min)",
  };
  if (typeof module !== "undefined" && module.exports) module.exports = locale;
  if (typeof window !== "undefined") {
    window.MetronomeLocaleMessages ??= {};
    window.MetronomeLocaleMessages['ja'] = locale;
  }
})();

;
(() => {
  "use strict";
  const locale = {
      pageTitle: "练习节拍器 — 找到你的节奏",
      appName: "练习节拍器",
      tagline: "找到节奏，稳步提升。",
      homeLabel: "节拍器主页",
      language: "语言",
      theme: "主题",
      themeSystem: "跟随系统",
      themeDark: "深色",
      themeLight: "浅色",
      yourPulse: "你的节拍",
      beatIndicator: "节拍指示器",
      beat: "第 {current} 拍，共 {total} 拍",
      bar: "第 {current} 小节，共 {total} 小节",
      setYourPace: "设置速度",
      tempo: "速度",
      manualTempo: "手动速度",
      adjustTempo: "调整速度",
      decrease5: "降低 5 BPM",
      decrease1: "降低 1 BPM",
      increase1: "提高 1 BPM",
      increase5: "提高 5 BPM",
      tempoSlider: "速度滑块",
      keyboardHint: "↑/↓ 调整 · Shift + 方向键：±5 · 空格：开始/停止 · T：敲击测速",
      start: "开始",
      stop: "停止",
      tapTempo: "敲击测量节拍速度",
      mode: "模式",
      metronome: "节拍器",
      speedLoop: "逐步加快速度",
      enduranceTraining: "耐力训练",
      fixedTempo: "固定速度",
      metronomePractice: "节拍器练习",
      metronomeDescription: "在上方设置速度并开始稳定的节拍。拍号、声音、预备拍和计时器选项在下方。",
      progressiveTempo: "渐进速度",
      speedLoopSetup: "逐步加快速度设置",
      speedLoopDescription: "按固定乐句逐步加快速度。只有到达所选小节组的开头时才会改变速度。",
      rampSettings: "速度递增设置",
      startBpm: "起始 BPM",
      speedLoopTempoContext: "速度循环：{start} → {target} BPM",
      targetBpm: "目标 BPM",
      rampDuration: "提速时长（分钟）",
      barsPerChange: "每隔多少小节改变速度",
      rampProgress: "渐进提速进度",
      rampProgressHeading: "渐进提速进度",
      rampHint: "每个乐句为 {count} {unit}。速度在每个乐句开始时改变。",
      endurancePractice: "耐力训练",
      enduranceTitle: "耐力训练",
      enduranceDescription: "先设置上方速度，然后交替进行专注练习和定时休息。",
      workoutSettings: "训练设置",
      practiceDurationSeconds: "练习时长（秒）",
      restDurationSeconds: "休息时长（秒）",
      numberOfSessions: "训练组数",
      workoutProgress: "训练进度",
      endurancePracticeStatus: "第 {current}/{total} 组 · 练习",
      enduranceRestStatus: "第 {current}/{total} 组 · 休息",
      endurancePracticeNow: "开始练习！",
      enduranceRestNow: "休息",
      enduranceComplete: "耐力训练完成",
      barUnit: "小节",
      barsUnit: "小节",
      makeItYours: "自定义",
      practiceSettings: "练习设置",
      stopToChange: "请停止播放后再更改设置。",
      meterSession: "拍号与练习时段",
      beatsPerBar: "每小节拍数",
      practiceTimer: "练习计时器",
      durationMinutes: "时长（分钟）",
      countIn: "开始前倒数",
      countInBeats: "倒数拍数",
      soundDisplay: "声音与显示",
      clickSound: "节拍音色",
      toneSoft: "柔和",
      toneClassic: "经典",
      toneBright: "明亮",
      subdivision: "细分节拍",
      quarterNotes: "四分音符",
      eighthNotes: "八分音符",
      sixteenthNotes: "十六分音符",
      accentPattern: "重音模式",
      downbeat: "只强调第一拍",
      backbeat: "强调偶数拍（第 2、4 拍等）",
      everyBeat: "每一拍",
      noAccents: "无重音",
      volume: "音量",
      metronomeVolume: "节拍器音量",
      keepScreenAwake: "保持屏幕常亮",
      recentPractice: "最近练习",
      historyEmpty: "已完成的练习会显示在此设备上。",
      clearHistory: "清除记录",
      historyEntry: "{mode} · {start} → {end} BPM",
      interrupted: "已中断",
      screenLockUnsupported: "此浏览器不支持保持屏幕常亮。",
      screenMayDim: "节拍器继续播放时，屏幕可能变暗。",
      screenWillStayAwake: "播放期间屏幕将保持常亮。",
      screenLockFailed: "无法保持屏幕常亮。播放仍会正常继续。",
      stopPlaybackToChangeMode: "请停止播放后再切换模式",
      playbackControls: "播放控制",
      tapResult: "测得速度：{bpm} BPM",
      keepTapping: "请继续敲击…",
      audioUnsupported: "此浏览器不支持音频。请尝试使用支持 Web Audio 的新版浏览器。",
      audioStartFailed: "无法启动音频。请检查浏览器音频权限，然后再次点击开始。",
      countInStatus: "预备拍",
      countInRemaining: "预备拍：{count}",
      sessionInterrupted: "应用离开屏幕后练习已暂停。点击“开始”即可重新开始。",
      rampTargetReached: "{bpm} BPM · 已达到目标并保持",
      rampNextPhrase: "下一乐句 {next} BPM",
      rampProgressText: "下一乐句 {next} BPM",
      rampProgressDetail: "已完成 {percent}% · {remaining} · 已用 {time}",
      rampFinished: "已达到目标",
      timeLeft: "剩余时间 {time}",
      enduranceTimeRemaining: "剩余时间",
      elapsed: "已用时间 {time}",
      practiceComplete: "练习时间结束",
      appInitFailed: "无法初始化应用。",
      bpmAccessible: "每分钟 {bpm} 拍",
      hapticFeedback: "Haptic feedback",
      midiOutput: "MIDI clock output",
      customAccent: "Custom accents",
      accentBeatsLabel: "Accent beats",
      installApp: "Install app",
      exportHistory: "Export CSV",
      presets: "Presets",
      loadPreset: "Load",
      savePreset: "Save preset",
      deletePreset: "Delete",
      streak: "Practice streak",
      streakDays: "{days} day streak",
      totalPractice: "Total practice: {minutes} min",
      dailyGoal: "Daily goal (min)",
  };
  if (typeof module !== "undefined" && module.exports) module.exports = locale;
  if (typeof window !== "undefined") {
    window.MetronomeLocaleMessages ??= {};
    window.MetronomeLocaleMessages['zh-CN'] = locale;
  }
})();

;
(() => {
  "use strict";
  const locale = {
      pageTitle: "연습용 메트로놈 — 나만의 리듬 찾기",
      appName: "연습용 메트로놈",
      tagline: "리듬을 찾고 템포를 만들어 보세요.",
      homeLabel: "메트로놈 홈",
      language: "언어",
      theme: "테마",
      themeSystem: "시스템",
      themeDark: "어둡게",
      themeLight: "밝게",
      yourPulse: "나의 박자",
      beatIndicator: "박자 표시기",
      beat: "전체 {total}박 중 {current}박",
      bar: "전체 {total}마디 중 {current}마디",
      setYourPace: "템포 설정",
      tempo: "템포",
      manualTempo: "수동 템포",
      adjustTempo: "템포 조절",
      decrease5: "5 BPM 낮추기",
      decrease1: "1 BPM 낮추기",
      increase1: "1 BPM 높이기",
      increase5: "5 BPM 높이기",
      tempoSlider: "템포 슬라이더",
      keyboardHint: "↑/↓ 조절 · Shift + 화살표: ±5 · Space: 시작/정지 · T: 탭 템포",
      start: "시작",
      stop: "정지",
      tapTempo: "박자를 탭해 템포 측정",
      mode: "모드",
      metronome: "메트로놈",
      speedLoop: "템포 단계적으로 높이기",
      enduranceTraining: "지구력",
      fixedTempo: "고정 템포",
      metronomePractice: "메트로놈 연습",
      metronomeDescription: "위에서 템포를 설정하고 일정한 박자를 시작하세요. 박자표, 소리, 카운트인, 타이머는 아래에서 설정할 수 있습니다.",
      progressiveTempo: "점진적 템포",
      speedLoopSetup: "템포 단계 높이기 설정",
      speedLoopDescription: "정해진 프레이즈에 맞춰 템포를 높입니다. 선택한 마디 묶음이 시작될 때만 템포가 바뀝니다.",
      rampSettings: "템포 높이기 설정",
      startBpm: "시작 BPM",
      speedLoopTempoContext: "스피드 루프: {start} → {target} BPM",
      targetBpm: "목표 BPM",
      rampDuration: "향상 시간(분)",
      barsPerChange: "몇 마디마다 템포를 변경할지",
      rampProgress: "점진적 템포 진행률",
      rampProgressHeading: "템포 증가 진행률",
      rampHint: "프레이즈는 {count}{unit}로 구성됩니다. 각 프레이즈가 시작될 때 템포가 바뀝니다.",
      endurancePractice: "지구력 연습",
      enduranceTitle: "지구력 훈련",
      enduranceDescription: "위에서 템포를 설정하고 집중 연습과 정해진 휴식 시간을 번갈아 진행하세요.",
      workoutSettings: "훈련 설정",
      practiceDurationSeconds: "연습 시간(초)",
      restDurationSeconds: "휴식 시간(초)",
      numberOfSessions: "세션 수",
      workoutProgress: "훈련 진행 상황",
      endurancePracticeStatus: "{total}회 중 {current}회 · 연습",
      enduranceRestStatus: "{total}회 중 {current}회 · 휴식",
      endurancePracticeNow: "연습!",
      enduranceRestNow: "휴식",
      enduranceComplete: "지구력 훈련 완료",
      barUnit: "마디",
      barsUnit: "마디",
      makeItYours: "맞춤 설정",
      practiceSettings: "연습 설정",
      stopToChange: "설정을 변경하려면 재생을 중지하세요.",
      meterSession: "박자표 및 연습 세션",
      beatsPerBar: "한 마디 박자 수",
      practiceTimer: "연습 타이머",
      durationMinutes: "시간(분)",
      countIn: "카운트인",
      countInBeats: "카운트인 박자 수",
      soundDisplay: "소리 및 화면",
      clickSound: "클릭 소리",
      toneSoft: "부드럽게",
      toneClassic: "클래식",
      toneBright: "선명하게",
      subdivision: "박자 세분화",
      quarterNotes: "4분음표",
      eighthNotes: "8분음표",
      sixteenthNotes: "16분음표",
      accentPattern: "강세 패턴",
      downbeat: "첫 박만 강조",
      backbeat: "짝수 박 강조(2박, 4박 등)",
      everyBeat: "매 박",
      noAccents: "강세 없음",
      volume: "음량",
      metronomeVolume: "메트로놈 음량",
      keepScreenAwake: "화면 켜짐 유지",
      recentPractice: "최근 연습",
      historyEmpty: "완료된 세션이 이 기기에 표시됩니다.",
      clearHistory: "기록 지우기",
      historyEntry: "{mode} · {start} → {end} BPM",
      interrupted: "중단됨",
      screenLockUnsupported: "이 브라우저는 화면 켜짐 유지를 지원하지 않습니다.",
      screenMayDim: "메트로놈이 계속 재생되는 동안 화면이 어두워질 수 있습니다.",
      screenWillStayAwake: "재생 중에는 화면이 켜진 상태로 유지됩니다.",
      screenLockFailed: "화면 켜짐을 유지할 수 없습니다. 재생은 정상적으로 계속됩니다.",
      stopPlaybackToChangeMode: "모드를 변경하려면 재생을 중지하세요",
      playbackControls: "재생 컨트롤",
      tapResult: "측정된 템포: {bpm} BPM",
      keepTapping: "계속 탭하세요…",
      audioUnsupported: "이 브라우저는 오디오를 지원하지 않습니다. Web Audio를 지원하는 최신 브라우저를 사용하세요.",
      audioStartFailed: "오디오를 시작할 수 없습니다. 브라우저 오디오 권한을 확인한 후 다시 시작을 누르세요.",
      countInStatus: "카운트인",
      countInRemaining: "카운트인: {count}",
      sessionInterrupted: "앱이 화면에서 사라져 세션이 일시 중지되었습니다. 시작을 눌러 다시 시작하세요.",
      rampTargetReached: "{bpm} BPM · 목표 도달, 유지 중",
      rampNextPhrase: "다음 프레이즈 {next} BPM",
      rampProgressText: "다음 프레이즈 {next} BPM",
      rampProgressDetail: "{percent}% 완료 · {remaining} · 경과 {time}",
      rampFinished: "목표 도달",
      timeLeft: "남은 시간 {time}",
      enduranceTimeRemaining: "남은 시간",
      elapsed: "경과 시간 {time}",
      practiceComplete: "연습 시간이 끝났습니다",
      appInitFailed: "앱을 초기화할 수 없습니다.",
      bpmAccessible: "분당 {bpm}박",
      hapticFeedback: "Haptic feedback",
      midiOutput: "MIDI clock output",
      customAccent: "Custom accents",
      accentBeatsLabel: "Accent beats",
      installApp: "Install app",
      exportHistory: "Export CSV",
      presets: "Presets",
      loadPreset: "Load",
      savePreset: "Save preset",
      deletePreset: "Delete",
      streak: "Practice streak",
      streakDays: "{days} day streak",
      totalPractice: "Total practice: {minutes} min",
      dailyGoal: "Daily goal (min)",
  };
  if (typeof module !== "undefined" && module.exports) module.exports = locale;
  if (typeof window !== "undefined") {
    window.MetronomeLocaleMessages ??= {};
    window.MetronomeLocaleMessages['ko'] = locale;
  }
})();

;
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

;
(() => {
  "use strict";

  const createMetronomeAudio = ({ CONFIG, clamp }) => {
    const tones = Object.freeze({
      soft: { type: "sine", down: 950, up: 650 },
      classic: { type: "sine", down: CONFIG.CLICK_FREQ_DOWN, up: CONFIG.CLICK_FREQ_UP },
      bright: { type: "triangle", down: 2200, up: 1450 },
    });

    class AudioEngine {
      constructor() {
        this.ctx = null;
        this.master = null;
        this.volume = 0.65;
        this.clickTone = tones.classic;
      }

      setVolume(volume) {
        this.volume = Number.isFinite(volume) ? clamp(volume, 0, 1) : this.volume;
        if (this.master) this.master.gain.setTargetAtTime(this.volume, this.now, 0.01);
      }

      setClickTone(tone) {
        this.clickTone = tones[tone] ?? tones.classic;
      }

      ensure() {
        if (!this.ctx) {
          const Ctx = window.AudioContext || window.webkitAudioContext;
          if (!Ctx) throw new Error("Web Audio API is not supported in this browser.");
          this.ctx = new Ctx({ latencyHint: "interactive" });
          this.master = this.ctx.createGain();
          this.master.gain.value = this.volume;
          this.master.connect(this.ctx.destination);
        }
        return this.ctx;
      }

      async resume() {
        const ctx = this.ensure();
        if (ctx.state === "suspended") await ctx.resume();
        return ctx;
      }

      get now() {
        return this.ctx ? this.ctx.currentTime : 0;
      }

      scheduleClick(time, accent, isSubdivision = false) {
        const ctx = this.ctx;
        if (!ctx || !Number.isFinite(time)) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = this.clickTone.type;
        osc.frequency.setValueAtTime(accent ? this.clickTone.down : this.clickTone.up, time);

        const peak = isSubdivision ? CONFIG.CLICK_PEAK_SUB : accent ? CONFIG.CLICK_PEAK : CONFIG.CLICK_PEAK_UP;
        gain.gain.setValueAtTime(0.0001, time);
        gain.gain.exponentialRampToValueAtTime(peak, time + 0.002);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + CONFIG.CLICK_DURATION);
        osc.connect(gain);
        gain.connect(this.master || ctx.destination);
        osc.start(time);
        osc.stop(time + CONFIG.CLICK_DURATION + 0.01);
        osc.onended = () => {
          osc.disconnect();
          gain.disconnect();
        };
      }

      scheduleAlert(time, freq = 880, duration = 0.25) {
        const ctx = this.ctx;
        if (!ctx || !Number.isFinite(time)) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, time);
        gain.gain.setValueAtTime(0.0001, time);
        gain.gain.exponentialRampToValueAtTime(0.7, time + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
        osc.connect(gain);
        gain.connect(this.master || ctx.destination);
        osc.start(time);
        osc.stop(time + duration + 0.02);
        osc.onended = () => {
          osc.disconnect();
          gain.disconnect();
        };
      }

      scheduleCue(time, freq = 880, duration = 0.16) {
        const ctx = this.ctx;
        if (!ctx || !Number.isFinite(time)) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, time);
        gain.gain.setValueAtTime(0.0001, time);
        gain.gain.exponentialRampToValueAtTime(0.28, time + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
        osc.connect(gain);
        // Route cues through the master gain so the volume control applies.
        gain.connect(this.master || ctx.destination);
        osc.start(time);
        osc.stop(time + duration + 0.02);
        osc.onended = () => {
          osc.disconnect();
          gain.disconnect();
        };
      }
    }

    class Scheduler {
      constructor(engine, onBeat) {
        this.engine = engine;
        this.onBeat = onBeat;
        this.bpm = CONFIG.DEFAULT_BPM;
        this.beatsPerBar = CONFIG.DEFAULT_BEATS;
        this.nextNoteTime = 0;
        this.beatIndex = 0;
        this.timerId = null;
        this.running = false;
        this.subdivisions = 1;
        this.accentPattern = "downbeat";
        this.accentBeats = null;
        this.stopAt = null;
      }

      get secondsPerBeat() {
        return 60 / this.bpm;
      }

      setBpm(bpm) {
        this.bpm = Number.isFinite(bpm) ? clamp(bpm, CONFIG.MIN_BPM, CONFIG.MAX_BPM) : this.bpm;
      }

      setBeatsPerBar(n) {
        const value = Number.isFinite(n) ? Math.max(1, Math.round(n)) : this.beatsPerBar;
        this.beatsPerBar = value;
        if (this.beatIndex >= value) this.beatIndex = 0;
      }

      setSubdivisions(count) {
        const value = Number.isFinite(count) ? Math.max(1, Math.round(count)) : this.subdivisions;
        this.subdivisions = value;
      }

      setAccentPattern(pattern) {
        this.accentPattern = pattern;
      }

      setAccentBeats(beats) {
        this.accentBeats = Array.isArray(beats) ? beats.map((v) => Boolean(v)) : null;
      }

      setStopAt(time) {
        this.stopAt = Number.isFinite(time) ? time : null;
      }

      isAccented(beatIndex) {
        if (this.accentPattern === "every") return true;
        if (this.accentPattern === "backbeat") return beatIndex % 2 === 1;
        if (this.accentPattern === "none") return false;
        if (this.accentPattern === "custom") {
          if (Array.isArray(this.accentBeats) && this.accentBeats.length > beatIndex) {
            return Boolean(this.accentBeats[beatIndex]);
          }
          return beatIndex === 0;
        }
        return beatIndex === 0;
      }

      start(startTime, stopAt = null) {
        if (this.running) return;
        this.running = true;
        this.beatIndex = 0;
        this.nextNoteTime = startTime ?? this.engine.now + 0.05;
        this.stopAt = stopAt;
        this.tick();
        this.timerId = setInterval(() => this.tick(), CONFIG.SCHEDULER_INTERVAL);
      }

      stop() {
        this.running = false;
        if (this.timerId) {
          clearInterval(this.timerId);
          this.timerId = null;
        }
        this.stopAt = null;
      }

      tick() {
        if (!this.running) return;
        const horizon = this.engine.now + CONFIG.SCHEDULE_AHEAD;
        while (
          this.nextNoteTime < horizon &&
          (this.stopAt === null || this.nextNoteTime < this.stopAt)
        ) {
          const accent = this.isAccented(this.beatIndex);
          for (let subdivision = 0; subdivision < this.subdivisions; subdivision++) {
            const time = this.nextNoteTime + subdivision * this.secondsPerBeat / this.subdivisions;
            if (this.stopAt !== null && time >= this.stopAt) continue;
            this.engine.scheduleClick(time, subdivision === 0 && accent, subdivision > 0);
          }
          this.onBeat(this.beatIndex, this.nextNoteTime, this.beatsPerBar);
          this.nextNoteTime += this.secondsPerBeat;
          this.beatIndex = (this.beatIndex + 1) % this.beatsPerBar;
        }
      }
    }

    return { AudioEngine, Scheduler };
  };
  if (typeof window !== "undefined") window.createMetronomeAudio = createMetronomeAudio;
  if (typeof module !== "undefined" && module.exports) module.exports = createMetronomeAudio;
})();

;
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

;
(() => {
  "use strict";

  const supported = ["en-US", "pt-BR", "es", "it", "fr", "de", "ja", "zh-CN", "ko"];
  const messages = typeof window !== "undefined"
    ? window.MetronomeLocaleMessages
    : Object.fromEntries(supported.map((language) => [language, require(`./locales/${language}.js`)]));
  const keys = Object.keys(messages["en-US"]);
  Object.values(messages).forEach((locale) => {
    keys.forEach((key) => {
      if (typeof locale[key] !== "string") throw new Error(`Missing translation: ${key}`);
    });
  });
  let current = "en-US";
  const translate = (key, params = {}) => {
    const template = messages[current][key] ?? messages["en-US"][key] ?? key;
    return template.replace(/\{(\w+)\}/g, (_, name) => String(params[name] ?? `{${name}}`));
  };
  const setLanguage = (language) => {
    current = supported.includes(language) ? language : "en-US";
    if (typeof document !== "undefined") {
      if (document.documentElement) document.documentElement.lang = current;
      if (typeof document.querySelectorAll === "function") {
        document.querySelectorAll("[data-i18n]").forEach((element) => {
          const key = element.dataset.i18n;
          element.textContent = translate(key);
        });
        document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
          element.setAttribute("aria-label", translate(element.dataset.i18nAriaLabel));
        });
      }
      try { document.title = translate("pageTitle"); } catch { /* ignore */ }
    }
    return current;
  };
  const api = Object.freeze({ translate, setLanguage, get language() { return current; }, supported, keys });
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.MetronomeI18n = api;
})();

;
(() => {
  "use strict";

  window.createMetronomeAppControls = ({ CONFIG, t }) => {
    class BeatVisualizer {
      constructor(container, onBeatDraw = () => {}) {
        this.container = container;
        this.onBeatDraw = onBeatDraw;
        this.dots = [];
        this.queue = [];
        this.rafId = null;
        this.engine = null;
        this.subdivisions = 1;
      }

      attach(engine) {
        this.engine = engine;
      }

      setSubdivisions(count) {
        const value = Number.isFinite(count) ? Math.max(1, Math.round(count)) : this.subdivisions;
        if (value === this.subdivisions) return;
        this.subdivisions = value;
        if (this.dots.length) this.rebuild(this.dots.length);
      }

      rebuild(count) {
        this.container.textContent = "";
        this.container.style.setProperty("--beat-count", String(count));
        this.container.style.setProperty("--subdivision-count", String(this.subdivisions));
        this.dots = [];
        for (let i = 0; i < count; i++) {
          const dot = document.createElement("div");
          dot.className = "beat-dot" + (i === 0 ? " downbeat" : "");
          if (this.subdivisions > 1) {
            const subs = document.createElement("div");
            subs.className = "beat-subdivisions";
            for (let s = 0; s < this.subdivisions; s++) {
              const sub = document.createElement("span");
              sub.className = "beat-subdivision";
              subs.appendChild(sub);
            }
            dot.appendChild(subs);
          }
          this.container.appendChild(dot);
          this.dots.push(dot);
        }
        this.queue.length = 0;
      }

      enqueue(beatIndex, time, count) {
        if (this.dots.length !== count) this.rebuild(count);
        this.queue.push({ beatIndex, time });
        if (!this.rafId) this.loop();
      }

      loop = () => {
        const now = this.engine.now;
        let latest = null;
        while (this.queue.length && this.queue[0].time <= now) {
          latest = this.queue.shift();
        }
        if (latest) {
          this.draw(latest.beatIndex);
          this.onBeatDraw(latest.beatIndex, latest.time);
        }
        if (this.queue.length || latest) {
          this.rafId = requestAnimationFrame(this.loop);
        } else {
          this.rafId = null;
        }
      };

      draw(index) {
        this.dots.forEach((dot, i) => dot.classList.toggle("active", i === index));
        this.container.setAttribute("aria-label", t("beat", { current: index + 1, total: this.dots.length }));
      }

      clear() {
        this.queue.length = 0;
        if (this.rafId) cancelAnimationFrame(this.rafId);
        this.rafId = null;
        this.dots.forEach((dot) => dot.classList.remove("active"));
      }
    }

    class TapTempo {
      constructor(onTempo) {
        this.onTempo = onTempo;
        this.taps = [];
      }

      tap(now = performance.now()) {
        if (this.taps.length && now - this.taps[this.taps.length - 1] > CONFIG.TAP_WINDOW_MS) {
          this.taps = [];
        }
        this.taps.push(now);
        if (this.taps.length > CONFIG.TAP_MAX_SAMPLES + 1) this.taps.shift();
        if (this.taps.length < CONFIG.TAP_MIN_SAMPLES + 1) return null;

        const intervals = [];
        for (let i = 1; i < this.taps.length; i++) intervals.push(this.taps[i] - this.taps[i - 1]);
        // discard obvious outliers to stabilize tempo
        const sorted = [...intervals].sort((a, b) => a - b);
        const median = sorted[Math.floor(sorted.length / 2)];
        const filtered = intervals.filter((v) => Math.abs(v - median) <= median * 0.35);
        const list = filtered.length >= 2 ? filtered : intervals;
        const avgMs = list.reduce((a, b) => a + b, 0) / list.length;
        const bpm = Math.round(60000 / avgMs);
        const clamped = Math.min(CONFIG.MAX_BPM, Math.max(CONFIG.MIN_BPM, bpm));
        this.onTempo(clamped);
        return clamped;
      }

      reset() {
        this.taps = [];
      }
    }

    return { BeatVisualizer, TapTempo };
  };
})();

;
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


  window.createMetronomeTransportMethods = ({ MODES, CONFIG, t, formatTime, clamp, toInt, EnduranceWorkout, initialBpm, practiceTimerEnd }) => ({
    /* -------------------- State & persistence -------------------- */
    persist() {
      window.MetronomeStorage.save(this.state);
    },

    /* -------------------- Event binding -------------------- */
    bindEvents() {
      const e = this.el;

      e.bpmDisplay.addEventListener("animationend", (event) => {
        if (event.animationName === "tempo-change-pulse") {
          e.bpmDisplay.classList.remove("tempo-changed");
        }
      });
      e.playBtn.addEventListener("click", () => this.toggle());
      e.tapBtn.addEventListener("click", () => this.handleTap());
      e.stickyPlayBtn.addEventListener("click", () => e.playBtn.click());
      e.stickyTapBtn.addEventListener("click", () => e.tapBtn.click());
      e.themeSelect.addEventListener("change", () => {
        this.state.theme = e.themeSelect.value;
        this.applyTheme(this.state.theme);
        this.persist();
      });
      e.languageSelect.addEventListener("change", () => {
        this.state.language = e.languageSelect.value;
        this.applyLanguage(this.state.language);
        this.persist();
      });
      e.historyClear.addEventListener("click", () => {
        window.MetronomeStorage.clearSessions();
        this.renderHistory();
      });
      if (e.historyExport) {
        e.historyExport.addEventListener("click", () => this.exportHistory());
      }
      if (e.presetLoad) {
        e.presetLoad.addEventListener("click", () => this.loadPreset());
      }
      if (e.presetSave) {
        e.presetSave.addEventListener("click", () => this.savePreset());
      }
      if (e.presetDelete) {
        e.presetDelete.addEventListener("click", () => this.deletePreset());
      }
      e.enduranceProgress.addEventListener("animationend", (event) => {
        if (event.target !== e.enduranceProgress) return;
        if (event.animationName === "endurance-enter") {
          e.enduranceProgress.classList.remove("is-entering");
        } else if (event.animationName === "endurance-exit" &&
            e.enduranceProgress.classList.contains("is-exiting")) {
          e.enduranceProgress.hidden = true;
          e.enduranceProgress.classList.remove("is-exiting");
        }
      });
      e.loopProgress.addEventListener("animationend", (event) => {
        if (event.target !== e.loopProgress) return;
        if (event.animationName === "loop-enter") {
          e.loopProgress.classList.remove("is-entering");
        } else if (event.animationName === "loop-exit" &&
            e.loopProgress.classList.contains("is-exiting")) {
          e.loopProgress.hidden = true;
          e.loopProgress.classList.remove("is-exiting");
        }
      });
      e.minus5.addEventListener("click", () => this.nudge(-5));
      e.minus1.addEventListener("click", () => this.nudge(-1));
      e.plus1.addEventListener("click", () => this.nudge(1));
      e.plus5.addEventListener("click", () => this.nudge(5));

      e.slider.addEventListener("input", () => {
        const parsed = Number(e.slider.value);
        if (!Number.isFinite(parsed) || e.slider.value === "") {
          this.renderBpm();
          return;
        }
        this.setBpm(Math.round(parsed));
      });

      e.beatsPerBar.addEventListener("change", () => {
        if (this.running) return;
        this.state.beatsPerBar = toInt(e.beatsPerBar.value, CONFIG.DEFAULT_BEATS);
        this.scheduler.setBeatsPerBar(this.state.beatsPerBar);
        this.visualizer.rebuild(this.state.beatsPerBar);
        this.updateBeatCounter();
        this.persist();
      });

      e.timerEnabled.addEventListener("change", () => {
        this.state.timerEnabled = e.timerEnabled.checked;
        e.timerFields.hidden = !this.state.timerEnabled;
        this.persist();
      });

      e.timerMinutes.addEventListener("change", () => {
        this.state.timerMinutes = clamp(toInt(e.timerMinutes.value, 5), 1, 180);
        e.timerMinutes.value = this.state.timerMinutes;
        this.persist();
      });

      e.clickTone.addEventListener("change", () => {
        this.state.clickTone = e.clickTone.value;
        this.engine.setClickTone(this.state.clickTone);
        this.persist();
      });

      e.subdivisions.addEventListener("change", () => {
        this.state.subdivisions = Math.max(1, Math.round(toInt(e.subdivisions.value, 1)));
        e.subdivisions.value = String(this.state.subdivisions);
        this.scheduler.setSubdivisions(this.state.subdivisions);
        this.visualizer.setSubdivisions(this.state.subdivisions);
        this.persist();
      });

      e.accentPattern.addEventListener("change", () => {
        this.state.accentPattern = e.accentPattern.value;
        this.scheduler.setAccentPattern(this.state.accentPattern);
        this.renderAccentBeats();
        this.persist();
      });

      if (e.vibrateEnabled) {
        e.vibrateEnabled.addEventListener("change", () => {
          this.state.vibrateEnabled = e.vibrateEnabled.checked;
          this.persist();
        });
      }
      if (e.midiEnabled) {
        e.midiEnabled.addEventListener("change", () => {
          this.state.midiEnabled = e.midiEnabled.checked;
          this.persist();
          if (this.state.midiEnabled) this.initMidi();
        });
      }

      e.volume.addEventListener("input", () => {
        const parsed = Number(e.volume.value);
        if (!Number.isFinite(parsed)) return;
        this.state.volume = clamp(parsed, 0, 1);
        e.volume.value = String(this.state.volume);
        this.el.volumeValue.value = `${Math.round(this.state.volume * 100)}%`;
        this.engine.setVolume(this.state.volume);
        this.persist();
      });

      e.countdownEnabled.addEventListener("change", () => {
        this.state.countdownEnabled = e.countdownEnabled.checked;
        e.countdownFields.hidden = !this.state.countdownEnabled;
        this.persist();
      });

      e.countdownBeats.addEventListener("change", () => {
        const parsed = toInt(e.countdownBeats.value, 4);
        this.state.countdownBeats = [4, 8].includes(parsed) ? parsed : 4;
        e.countdownBeats.value = String(this.state.countdownBeats);
        this.persist();
      });

      e.wakeLockEnabled.addEventListener("change", () => {
        this.state.wakeLockEnabled = e.wakeLockEnabled.checked;
        this.persist();
        if (!this.state.wakeLockEnabled) this.releaseWakeLock();
        else if (this.running) this.acquireWakeLock();
      });

      const loopInputs = [
        [e.loopStart, "loopStart", 30, 300],
        [e.loopTarget, "loopTarget", 30, 300],
        [e.loopMinutes, "loopMinutes", 1, 120],
        [e.loopBars, "loopBars", 1, 32],
      ];
      loopInputs.forEach(([input, key, min, max]) => {
        input.addEventListener("change", () => {
          this.state[key] = clamp(toInt(input.value, this.state[key]), min, max);
          input.value = this.state[key];
          if (key === "loopBars") this.updateLoopPhraseText();
          if (key === "loopStart" || key === "loopTarget") this.updateLoopTempoContext();
          this.persist();
        });
      });

      const enduranceInputs = [
        [e.endurancePracticeSeconds, "endurancePracticeSeconds", 1, 3600],
        [e.enduranceRestSeconds, "enduranceRestSeconds", 0, 3600],
        [e.enduranceSessions, "enduranceSessions", 1, 99],
      ];
      enduranceInputs.forEach(([input, key, min, max]) => {
        input.addEventListener("change", () => {
          this.state[key] = clamp(toInt(input.value, this.state[key]), min, max);
          input.value = this.state[key];
          this.persist();
        });
      });

      e.tabs.forEach((tab) => {
        tab.addEventListener("click", () => this.setMode(tab.dataset.mode));
      });
      e.tabs.forEach((tab, index) => {
        tab.addEventListener("keydown", (ev) => {
          let nextIndex;
          if (ev.key === "ArrowRight" || ev.key === "ArrowDown") nextIndex = (index + 1) % e.tabs.length;
          else if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") nextIndex = (index - 1 + e.tabs.length) % e.tabs.length;
          else if (ev.key === "Home") nextIndex = 0;
          else if (ev.key === "End") nextIndex = e.tabs.length - 1;
          else return;
          ev.preventDefault();
          e.tabs[nextIndex].focus();
          e.tabs[nextIndex].click();
        });
      });

      // Keyboard: space toggles, arrows nudge, T taps.
      document.addEventListener("keydown", (ev) => {
        if (ev.repeat && (ev.code === "Space" || ev.key.toLowerCase() === "t")) return;
        if (ev.target instanceof HTMLElement && ev.target.closest("button, input, select, textarea, [contenteditable='true']")) return;
        if (ev.code === "Space") {
          ev.preventDefault();
          this.toggle();
        } else if (ev.code === "ArrowUp") {
          ev.preventDefault();
          this.nudge(ev.shiftKey ? 5 : 1);
        } else if (ev.code === "ArrowDown") {
          ev.preventDefault();
          this.nudge(ev.shiftKey ? -5 : -1);
        } else if (ev.key.toLowerCase() === "t") {
          this.handleTap();
        }
      });

      // Keep playback running in the background; resume the audio context when visible again.
      document.addEventListener("visibilitychange", () => {
        if (!document.hidden && this.engine?.ctx?.state === "suspended") {
          this.engine.ctx.resume().catch(() => {});
        }
      });
      window.addEventListener("pagehide", () => this.handlePlaybackInterruption());
    },

    setMode(mode, { persistChange = true } = {}) {
      if (!Object.values(MODES).includes(mode)) return;
      this.state.mode = mode;
      this.el.tabs.forEach((t) => {
        const active = t.dataset.mode === mode;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
        t.tabIndex = active ? 0 : -1;
      });
      this.el.speedloopFields.hidden = mode !== MODES.SPEEDLOOP;
      this.el.metronomePanel.hidden = mode !== MODES.METRONOME;
      this.el.enduranceFields.hidden = mode !== MODES.ENDURANCE;
      this.el.loopProgress.hidden = mode !== MODES.SPEEDLOOP || this.phase !== "playing";
      this.el.enduranceProgress.hidden = mode !== MODES.ENDURANCE || !this.enduranceWorkout;
      this.el.timerOption.hidden = mode === MODES.ENDURANCE;
      this.el.timerFields.hidden = mode === MODES.ENDURANCE || !this.state.timerEnabled;
      this.updateLoopTempoContext();
      this.updateTempoControlAvailability();
      if (persistChange) this.persist();
    },

    /* -------------------- Tempo -------------------- */
    setBpm(bpm, { fromTap = false } = {}) {
      if (this.running && this.state.mode === MODES.SPEEDLOOP) return;
      if (!Number.isFinite(bpm)) return;
      const value = clamp(Math.round(bpm), CONFIG.MIN_BPM, CONFIG.MAX_BPM);
      this.state.bpm = value;
      this.scheduler.setBpm(value); // takes effect on next scheduled beat
      this.renderBpm();
      this.persist();
      if (fromTap) this.flashTap();
    },

    nudge(delta) {
      if (this.state.mode === MODES.SPEEDLOOP && this.running) return; // ramp owns tempo
      this.setBpm(this.state.bpm + delta);
      this.pulsePlay();
    },

    handleTap() {
      if (this.running && this.state.mode === MODES.SPEEDLOOP) return;
      const bpm = this.tap.tap(performance.now());
      if (bpm !== null) this.flashTap();
      this.setStatus(bpm !== null ? "tapResult" : "keepTapping", bpm === null ? {} : { bpm });
    },

    flashTap() {
      this.el.tapBtn.classList.add("flash");
      setTimeout(() => this.el.tapBtn.classList.remove("flash"), 90);
    },

    pulsePlay() {
      const btn = this.el.playBtn;
      btn.classList.remove("pulse");
      void btn.offsetWidth; // restart animation
      btn.classList.add("pulse");
    },

    /* -------------------- Transport -------------------- */
    async toggle() {
      if (this.running) {
        this.stop();
      } else {
        await this.start();
      }
    },

    async start() {
      try {
        await this.engine.resume(); // satisfies autoplay policy on user gesture
      } catch (err) {
        console.warn("Audio could not start.", err);
        this.setStatus(err instanceof Error && err.message.includes("not supported")
          ? "audioUnsupported"
          : "audioStartFailed");
        return;
      }

      this.running = true;
      this.updateTempoControlAvailability();
      if (this.state.wakeLockEnabled) this.acquireWakeLock();
      this.alertShown = false;
      this.el.readout.classList.remove("alert");
      this.el.readout.textContent = "";
      if (this.state.mode === MODES.ENDURANCE) {
        this.el.enduranceProgress.hidden = true;
        this.el.enduranceProgressFill.style.width = "0%";
        this.el.enduranceProgressTrack.setAttribute("aria-valuenow", "0");
      }
      this.el.playBtn.setAttribute("aria-pressed", "true");
      this.el.playBtn.classList.add("running");
      this.tap.reset();

      const now = this.engine.now;
      const leadIn = 0.08;
      const useCountIn = this.state.countdownEnabled;

      this.scheduler.setBeatsPerBar(this.state.beatsPerBar);
      this.scheduler.setSubdivisions(this.state.subdivisions);
      this.scheduler.setAccentPattern(this.state.accentPattern);
      this.state.bpm = initialBpm(this.state.mode, this.state.bpm, this.state.loopStart);
      this.scheduler.setBpm(this.state.bpm);
      this.renderBpm();

      if (useCountIn) {
        this.phase = "countin";
        const beats = this.state.countdownBeats;
        const spb = 60 / this.currentBpm();
        this.countInEndTime = now + leadIn + beats * spb;
        this.setStatus("countInStatus");
        this.el.playLabel.textContent = t("stop");
        this.scheduler.start(now + leadIn);
        this.scheduleCountInTicks(now + leadIn, beats, spb);
      } else {
        this.beginMainSession(now + leadIn);
      }

      this.startFrameLoop();
    },

    /** Beat-by-beat count-in readout (no-op audio beyond the metronome clicks). */
    scheduleCountInTicks(startTime, beats, spb) {
      this.countInRemaining = beats;
      const update = () => {
        if (!this.running || this.phase !== "countin") return;
        const remaining = Math.ceil((this.countInEndTime - this.engine.now) / spb);
        if (remaining <= 0) {
          this.beginMainSession(this.countInEndTime);
          return;
        }
        this.setStatus("countInRemaining", { count: remaining });
        setTimeout(update, 40);
      };
      update();
    },

    beginMainSession(atTime) {
      this.phase = "playing";
      this.sessionStartTime = atTime;
      this.sessionStartedBpm = this.state.bpm;
      this.sessionLogged = false;
      this.setStatus("");
      this.el.playLabel.textContent = t("stop");

      const mode = this.state.mode;
      if (mode === MODES.SPEEDLOOP) {
        this.speedLoopCadence.reset(this.state.loopBars);
        this.speedLoopBar = 0;
        this.el.phraseLabel.hidden = false;
        this.el.phraseLabel.textContent = t("bar", { current: 1, total: this.state.loopBars });
        this.ramp.configure({
          start: this.state.loopStart,
          target: this.state.loopTarget,
          minutes: this.state.loopMinutes,
        });
        this.ramp.begin(atTime);
        this.updateLoopPhraseText();
        this.state.bpm = this.ramp.start;
        this.scheduler.setBpm(this.ramp.start);
        this.renderBpm();
        this.showLoopProgress();
        const pendingBeats = this.pendingSpeedLoopBeats;
        this.pendingSpeedLoopBeats = [];
        pendingBeats.forEach(({ time, beatsPerBar }) => this.advanceSpeedLoop(time, beatsPerBar));
      } else if (mode === MODES.ENDURANCE) {
        this.el.phraseLabel.hidden = true;
        this.el.loopProgress.hidden = true;
        this.enduranceWorkout = new EnduranceWorkout({
          practiceSeconds: this.state.endurancePracticeSeconds,
          restSeconds: this.state.enduranceRestSeconds,
          sessions: this.state.enduranceSessions,
        });
        this.showEnduranceProgress();
        this.enduranceWorkout.start(atTime);
        this.startEndurancePractice(atTime);
        this.playEnduranceCue("practice", atTime);
      } else {
        this.pendingSpeedLoopBeats = [];
        this.el.phraseLabel.hidden = true;
        this.el.loopProgress.hidden = true;
      }

      this.timerEndTime = mode === MODES.ENDURANCE
        ? null
        : practiceTimerEnd(atTime, this.state.timerEnabled, this.state.timerMinutes);

      if (mode !== MODES.ENDURANCE && !this.scheduler.running) {
        this.scheduler.start(atTime);
      }
    },

    stop({ preserveReadout = false } = {}) {
      this.recordSession(false);
      this.running = false;
      this.updateTempoControlAvailability();
      this.releaseWakeLock();
      this.phase = "idle";
      this.enduranceWorkout = null;
      this.pendingSpeedLoopBeats = [];
      this.el.phraseLabel.hidden = true;
      this.scheduler.stop();
      this.visualizer.clear();
      this.el.playBtn.classList.remove("running");
      this.el.playBtn.setAttribute("aria-pressed", "false");
      this.el.playLabel.textContent = t("start");
      if (this.state.mode === MODES.SPEEDLOOP) this.hideLoopProgress();
      else this.el.loopProgress.hidden = true;
      this.el.progressFill.style.width = "0%";
      this.el.progressTrack.setAttribute("aria-valuenow", "0");
      this.el.progressText.textContent = "0%";
      if (this.state.mode === MODES.ENDURANCE) {
        if (preserveReadout) {
          this.el.enduranceCommand.textContent = "";
          this.el.enduranceStage.textContent = t("enduranceComplete");
          this.el.enduranceCountdown.textContent = "";
          this.el.enduranceProgressFill.style.width = "100%";
          this.el.enduranceProgressTrack.setAttribute("aria-valuenow", "100");
        } else {
          this.hideEnduranceProgress();
          this.el.enduranceProgressFill.style.width = "0%";
          this.el.enduranceProgressTrack.setAttribute("aria-valuenow", "0");
        }
      }
      if (!preserveReadout) {
        this.el.readout.classList.remove("alert");
        this.el.readout.textContent = "";
      }
      this.setStatus("");
      if (this.rafId) cancelAnimationFrame(this.rafId);
      this.rafId = null;
      this.timerEndTime = null;
      this.countInEndTime = null;
      this.persist();
    },

    handlePlaybackInterruption() {
      if (!this.running) return;
      this.recordSession(true);
      this.running = false;
      this.phase = "idle";
      this.enduranceWorkout = null;
      this.scheduler.stop();
      this.visualizer.clear();
      this.pendingSpeedLoopBeats = [];
      this.releaseWakeLock();
      if (this.rafId) cancelAnimationFrame(this.rafId);
      this.rafId = null;
      this.el.playBtn.classList.remove("running");
      this.el.playBtn.setAttribute("aria-pressed", "false");
      this.el.playLabel.textContent = t("start");
      this.el.phraseLabel.hidden = true;
      this.el.loopProgress.hidden = true;
      this.el.enduranceProgress.hidden = true;
      this.countInEndTime = null;
      this.timerEndTime = null;
      this.updateTempoControlAvailability();
      this.setStatus("sessionInterrupted");
      this.persist();
      if (this.engine.ctx?.state === "running") {
        this.engine.ctx.suspend().catch((error) => {
          console.warn("Audio could not suspend after the app was hidden.", error);
        });
      }
    },

    recordSession(interrupted) {
      if ((this.phase !== "playing" && this.phase !== "resting") || this.sessionLogged) return;
      const endedAt = this.engine.now;
      const sessions = window.MetronomeStorage.saveSession({
        startedAt: Date.now() - Math.max(0, endedAt - this.sessionStartTime) * 1000,
        durationSec: Math.max(0, endedAt - this.sessionStartTime),
        mode: this.state.mode,
        startBpm: this.sessionStartedBpm,
        endBpm: this.state.bpm,
        interrupted,
      });
      this.sessionLogged = true;
      this.renderHistory(sessions);
      if (!interrupted) this.updateStreakOnSession();
    },

    /* -------------------- Frame loop (UI sync only) -------------------- */
    startFrameLoop() {
      if (this.rafId) return;
      const frame = () => {
        if (!this.running) {
          this.rafId = null;
          return;
        }
        this.updateFrame();
        this.rafId = requestAnimationFrame(frame);
      };
      this.rafId = requestAnimationFrame(frame);
    },

    updateFrame() {
      const now = this.engine.now;

      // Speed loop: drive tempo from the audio clock.
      if (this.phase === "playing" && this.state.mode === MODES.SPEEDLOOP) {
        this.updateSpeedLoopFrame(now);
        // Ramp finishes and holds at target indefinitely; no stop.
      }

      if (
        this.state.mode === MODES.ENDURANCE &&
        (this.phase === "playing" || this.phase === "resting") &&
        this.enduranceWorkout
      ) {
        this.updateEnduranceFrame(now);
        return;
      }

      // Practice timer.
      if (this.phase === "playing" && this.timerEndTime !== null) {
        const remaining = this.timerEndTime - now;
        this.el.readout.textContent = t("timeLeft", { time: formatTime(remaining) });
        if (remaining <= 0 && !this.alertShown) {
          this.alertShown = true;
          this.fireTimerAlert(now);
          this.stop({ preserveReadout: true });
        }
      } else {
        this.el.readout.textContent = "";
      }
    },

    fireTimerAlert(now, messageKey = "practiceComplete") {
      // Audio alert: three tones scheduled on the audio clock.
      this.engine.scheduleAlert(now + 0.0, 880, 0.3);
      this.engine.scheduleAlert(now + 0.4, 880, 0.3);
      this.engine.scheduleAlert(now + 0.8, 1100, 0.5);
      this.el.readout.textContent = t(messageKey);
      this.el.readout.classList.add("alert");
      this.setStatus("");
      if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
    },

    async acquireWakeLock() {
      if (!this.state.wakeLockEnabled || !this.running || !("wakeLock" in navigator) || this.wakeLock || this.wakeLockPending) return;
      this.wakeLockPending = true;
      try {
        this.wakeLock = await navigator.wakeLock.request("screen");
        this.wakeLockPending = false;
        if (!this.running || !this.state.wakeLockEnabled) {
          this.releaseWakeLock();
          return;
        }
        this.wakeLock.addEventListener("release", () => {
          this.wakeLock = null;
          if (this.running && this.state.wakeLockEnabled && !document.hidden) {
            this.setWakeLockStatus("screenMayDim");
          }
        }, { once: true });
        this.setWakeLockStatus("screenWillStayAwake");
      } catch (error) {
        this.wakeLockPending = false;
        console.warn("Screen wake lock could not be acquired.", error);
        this.setWakeLockStatus("screenLockFailed");
      }
    },

          releaseWakeLock() {
      if (!this.wakeLock) return;
      const wakeLock = this.wakeLock;
      this.wakeLock = null;
      wakeLock.release().catch((error) => console.warn("Screen wake lock could not be released.", error));
      this.setWakeLockStatus("");
    },

    triggerHaptic(beatIndex) {
      if (!this.state.vibrateEnabled) return;
      if (!navigator.vibrate) return;
      try { navigator.vibrate(beatIndex === 0 ? 20 : 8); } catch { /* ignore */ }
    },

    midiOutputs: null,
    async initMidi() {
      if (!navigator.requestMIDIAccess) return;
      try {
        const access = await navigator.requestMIDIAccess({ sysex: false });
        this.midiOutputs = Array.from(access.outputs.values());
      } catch (err) {
        console.warn("MIDI access failed", err);
        this.midiOutputs = [];
      }
    },
    sendMidiClock() {
      if (!this.state.midiEnabled) return;
      if (!this.midiOutputs) this.initMidi();
      const outputs = this.midiOutputs || [];
      outputs.forEach((out) => {
        try { out.send([0xF8]); } catch { /* ignore */ }
      });
    },

    savePreset() {
      const name = window.prompt(t("savePreset"));
      if (!name) return;
      const preset = {
        name: String(name).slice(0, 40),
        bpm: this.state.bpm,
        beatsPerBar: this.state.beatsPerBar,
        subdivisions: this.state.subdivisions,
        accentPattern: this.state.accentPattern,
        accentBeats: this.state.accentBeats,
      };
      this.state.presets = [...(this.state.presets || []), preset].slice(-20);
      this.renderPresets();
      this.persist();
    },
    loadPreset() {
      const idx = Number(this.el.presetSelect?.value);
      if (!Number.isFinite(idx) || idx < 0) return;
      const preset = (this.state.presets || [])[idx];
      if (!preset) return;
      this.state.bpm = clamp(preset.bpm, CONFIG.MIN_BPM, CONFIG.MAX_BPM);
      this.state.beatsPerBar = preset.beatsPerBar;
      this.state.subdivisions = preset.subdivisions;
      this.state.accentPattern = preset.accentPattern;
      this.state.accentBeats = preset.accentBeats;
      this.scheduler.setBeatsPerBar(this.state.beatsPerBar);
      this.scheduler.setSubdivisions(this.state.subdivisions);
      this.scheduler.setAccentPattern(this.state.accentPattern);
      this.scheduler.setAccentBeats(this.state.accentBeats);
      this.scheduler.setBpm(this.state.bpm);
      this.visualizer.rebuild(this.state.beatsPerBar);
      this.updateBeatCounter();
      this.applyStateToUI();
      this.renderBpm();
      this.renderAccentBeats();
      this.persist();
    },
    deletePreset() {
      const idx = Number(this.el.presetSelect?.value);
      if (!Number.isFinite(idx) || idx < 0) return;
      this.state.presets = (this.state.presets || []).filter((_, i) => i !== idx);
      this.renderPresets();
      this.persist();
    },

    exportHistory() {
      const sessions = window.MetronomeStorage.loadSessions();
      const rows = [["startedAt", "durationSec", "mode", "startBpm", "endBpm", "interrupted"]];
      sessions.forEach((s) => rows.push([s.startedAt, s.durationSec, s.mode, s.startBpm, s.endBpm, s.interrupted]));
      const csv = rows.map((r) => r.join(",")).join("\n");
      const blob = new Blob([csv], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "practice-history.csv";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    },

    updateStreakOnSession() {
      const today = new Date().toISOString().slice(0, 10);
      if (this.state.lastPracticeDate !== today) {
        // check consecutive
        const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
        if (this.state.lastPracticeDate === yesterday) {
          this.state.streakDays = (this.state.streakDays || 0) + 1;
        } else {
          this.state.streakDays = 1;
        }
        this.state.lastPracticeDate = today;
      }
      const minutes = Math.round((this.engine.now - this.sessionStartTime) / 60);
      this.state.totalPracticeMinutes = (this.state.totalPracticeMinutes || 0) + Math.max(1, minutes);
      this.renderStreak();
      this.persist();
    },

  });
})();

;
(() => {
  "use strict";

  window.createMetronomeTrainingMethods = ({ MODES, t, formatTime, CONFIG }) => ({
    startEndurancePractice(atTime) {
      const continueCountIn = this.scheduler.running && this.phase === "playing";
      this.phase = "playing";
      this.scheduler.setBpm(this.state.bpm);
      if (continueCountIn) {
        this.scheduler.setStopAt(this.enduranceWorkout.phaseEndsAt);
      } else {
        this.scheduler.stop();
        this.visualizer.clear();
        this.scheduler.start(atTime, this.enduranceWorkout.phaseEndsAt);
      }
      this.updateEnduranceDisplay(atTime);
    },

    playEnduranceCue(phase, atTime) {
      this.engine.scheduleCue(atTime, phase === "rest" ? 440 : 880);
    },

    showEnduranceProgress() {
      const progress = this.el.enduranceProgress;
      progress.hidden = false;
      progress.classList.remove("is-entering", "is-exiting");
      progress.classList.add("is-entering");
    },

    hideEnduranceProgress() {
      const progress = this.el.enduranceProgress;
      progress.classList.remove("is-entering");
      progress.classList.add("is-exiting");
    },

    showLoopProgress() {
      const progress = this.el.loopProgress;
      progress.hidden = false;
      progress.classList.remove("is-entering", "is-exiting");
      progress.classList.add("is-entering");
    },

    hideLoopProgress() {
      const progress = this.el.loopProgress;
      progress.classList.remove("is-entering");
      progress.classList.add("is-exiting");
    },

    updateEnduranceDisplay(now) {
      if (!this.enduranceWorkout) return;
      const workout = this.enduranceWorkout;
      const remaining = Math.max(0, workout.phaseEndsAt - now);
      const phaseSeconds = workout.phase === "rest" ? workout.restSeconds : workout.practiceSeconds;
      const phaseElapsed = Math.min(phaseSeconds, Math.max(0, phaseSeconds - remaining));
      const completedSeconds = (workout.currentSession - 1) *
        (workout.practiceSeconds + workout.restSeconds) +
        (workout.phase === "rest" ? workout.practiceSeconds + phaseElapsed : phaseElapsed);
      const totalSeconds = workout.sessions * workout.practiceSeconds +
        (workout.sessions - 1) * workout.restSeconds;
      const percent = Math.round(Math.min(1, completedSeconds / totalSeconds) * 100);
      this.el.enduranceCommand.textContent = t(workout.phase === "rest"
        ? "enduranceRestNow"
        : "endurancePracticeNow");
      this.el.enduranceStage.textContent = t(workout.phase === "rest"
        ? "enduranceRestStatus"
        : "endurancePracticeStatus", {
        current: workout.currentSession,
        total: workout.sessions,
      });
      this.el.enduranceCountdown.textContent = formatTime(remaining);
      this.el.enduranceProgress.dataset.phase = workout.phase;
      this.el.enduranceProgressFill.style.width = `${percent}%`;
      this.el.enduranceProgressTrack.setAttribute("aria-valuenow", String(percent));
    },

    currentBpm() {
      return window.MetronomeTiming.initialBpm(this.state.mode, this.state.bpm, this.state.loopStart);
    },

    handleScheduledBeat(time, beatsPerBar) {
      if (this.state.mode !== MODES.SPEEDLOOP) return;
      if (this.phase === "countin" && time >= this.countInEndTime) {
        this.pendingSpeedLoopBeats.push({ time, beatsPerBar });
        return;
      }
      if (this.phase !== "playing" || time < this.sessionStartTime) return;
      this.advanceSpeedLoop(time, beatsPerBar);
    },

    advanceSpeedLoop(time, beatsPerBar) {
      if (!this.speedLoopCadence.advance(beatsPerBar)) return;
      const { bpm } = this.ramp.sample(time);
      if (bpm !== this.state.bpm) {
        this.state.bpm = bpm;
        this.scheduler.setBpm(bpm);
        this.renderBpm();
        this.pulseCurrentBpm();
      }
    },

    updatePhraseIndicator(beatIndex, time) {
      if (
        this.phase !== "playing" ||
        this.state.mode !== MODES.SPEEDLOOP ||
        time < this.sessionStartTime ||
        beatIndex !== 0
      ) return;
      this.speedLoopBar = this.speedLoopCadence.bar;
      this.el.phraseLabel.textContent = t("bar", {
        current: this.speedLoopBar,
        total: this.state.loopBars,
      });
    },

    nextSpeedLoopBpm(now) {
      if (this.speedLoopCadence.beatCount < 1) return this.ramp.sample(now).bpm;
      const phraseBeats = this.state.beatsPerBar * this.state.loopBars;
      const beatsUntilBoundary = phraseBeats - ((this.speedLoopCadence.beatCount - 1) % phraseBeats);
      const boundaryTime = this.scheduler.nextNoteTime +
        (beatsUntilBoundary - 1) * (60 / Math.max(CONFIG.MIN_BPM, this.state.bpm));
      return this.ramp.sample(Math.max(now, boundaryTime)).bpm;
    },

    updateSpeedLoopFrame(now) {
      const { progress, rampDone } = this.ramp.sample(now);
      const percent = Math.round(progress * 100);
      this.el.progressFill.style.width = `${percent}%`;
      this.el.progressTrack.setAttribute("aria-valuenow", String(percent));
      this.el.progressText.textContent = rampDone
        ? this.state.bpm === this.ramp.target
          ? t("rampTargetReached", { bpm: this.state.bpm })
          : t("rampNextPhrase", { next: this.nextSpeedLoopBpm(now) })
        : t("rampProgressText", { next: this.nextSpeedLoopBpm(now) });
      this.el.progressElapsed.textContent = t("rampProgressDetail", {
        percent,
        remaining: rampDone
          ? t("rampFinished")
          : t("timeLeft", { time: formatTime(this.ramp.durationSec - (now - this.ramp.startedAt)) }),
        time: formatTime(now - this.sessionStartTime),
      });
    },

    updateEnduranceFrame(now) {
      const transition = this.enduranceWorkout.advance(now);
      if (transition === "rest") {
        this.phase = "resting";
        this.scheduler.stop();
        this.visualizer.clear();
        this.playEnduranceCue("rest", now);
      } else if (transition === "practice") {
        const nextStart = now + 0.05;
        this.enduranceWorkout.phaseEndsAt += 0.05;
        this.startEndurancePractice(nextStart);
        this.playEnduranceCue("practice", nextStart);
      } else if (transition === "complete") {
        this.recordSession(false);
        this.alertShown = true;
        this.fireTimerAlert(now, "enduranceComplete");
        this.stop({ preserveReadout: true });
        return;
      }
      this.updateEnduranceDisplay(now);
    },
  });
})();

;
(() => {
  "use strict";

  window.createMetronomeAppUiMethods = ({ MODES, CONFIG, t, formatTime }) => ({
    applyStateToUI() {
      const state = this.state;
      this.el.beatsPerBar.value = String(state.beatsPerBar);
      this.el.timerEnabled.checked = state.timerEnabled;
      this.el.timerFields.hidden = !state.timerEnabled;
      this.el.timerMinutes.value = state.timerMinutes;
      this.el.clickTone.value = state.clickTone;
      this.el.subdivisions.value = String(state.subdivisions);
      this.el.accentPattern.value = state.accentPattern;
      this.el.volume.value = String(state.volume);
      this.el.volumeValue.value = `${Math.round(state.volume * 100)}%`;
      this.engine.setClickTone(state.clickTone);
      this.engine.setVolume(state.volume);
      this.el.countdownEnabled.checked = state.countdownEnabled;
      this.el.countdownFields.hidden = !state.countdownEnabled;
      this.el.countdownBeats.value = String(state.countdownBeats);
      this.el.wakeLockEnabled.checked = state.wakeLockEnabled;
      this.el.wakeLockEnabled.disabled = this.running || !("wakeLock" in navigator);
      if (this.el.vibrateEnabled) this.el.vibrateEnabled.checked = !!state.vibrateEnabled;
      if (this.el.midiEnabled) this.el.midiEnabled.checked = !!state.midiEnabled;
      if (!("wakeLock" in navigator)) this.setWakeLockStatus("screenLockUnsupported");
      this.el.loopStart.value = state.loopStart;
      this.el.loopTarget.value = state.loopTarget;
      this.el.loopMinutes.value = state.loopMinutes;
      this.el.loopBars.value = state.loopBars;
      this.el.endurancePracticeSeconds.value = state.endurancePracticeSeconds;
      this.el.enduranceRestSeconds.value = state.enduranceRestSeconds;
      this.el.enduranceSessions.value = state.enduranceSessions;
      this.updateLoopPhraseText();
      this.renderPresets();
      this.renderStreak();

      this.scheduler.setBpm(state.bpm);
      this.scheduler.setBeatsPerBar(state.beatsPerBar);
      this.scheduler.setSubdivisions(state.subdivisions);
      this.visualizer.setSubdivisions(state.subdivisions);
      this.scheduler.setAccentPattern(state.accentPattern);
      this.scheduler.setAccentBeats(state.accentBeats);
      this.renderAccentBeats();
      this.renderBpm();
      this.setMode(state.mode, { persistChange: false });
    },

    applyTheme(theme) {
      const value = ["system", "light", "dark"].includes(theme) ? theme : "system";
      this.el.themeSelect.value = value;
      if (value === "system") delete document.documentElement.dataset.theme;
      else document.documentElement.dataset.theme = value;
      const systemLight = window.matchMedia?.("(prefers-color-scheme: light)")?.matches ?? false;
      document.querySelector('meta[name="theme-color"]')?.setAttribute(
        "content",
        (value === "light" || (value === "system" && systemLight)) ? "#f3f5f8" : "#101114"
      );
    },

    applyLanguage(language) {
      this.state.language = window.MetronomeI18n.setLanguage(language);
      this.el.languageSelect.value = this.state.language;
      this.el.playLabel.textContent = t(this.running ? "stop" : "start");
      this.setStatus(this.statusMessageKey, this.statusMessageParams);
      this.setWakeLockStatus(this.wakeLockMessageKey);
      this.updateTempoControlAvailability();
      this.el.tempoTitle.textContent = t(this.state.mode === MODES.SPEEDLOOP ? "manualTempo" : "tempo");
      this.updateLoopTempoContext();
      this.updateLoopPhraseText();
      this.renderBpm();
      this.renderHistory();
      if (this.el.readout.classList.contains("alert")) {
        this.el.readout.textContent = t(this.state.mode === MODES.ENDURANCE
          ? "enduranceComplete"
          : "practiceComplete");
        if (this.state.mode === MODES.ENDURANCE) {
          this.el.enduranceCommand.textContent = "";
          this.el.enduranceStage.textContent = t("enduranceComplete");
        }
      }
    },

    bindColorScheme() {
      const query = window.matchMedia?.("(prefers-color-scheme: light)");
      if (!query) return;
      const update = () => {
        if (this.state.theme === "system") this.applyTheme("system");
      };
      if (query.addEventListener) query.addEventListener("change", update);
      else query.addListener(update);
    },

    renderBpm() {
      const bpm = this.state.bpm;
      this.el.bpmValue.textContent = String(bpm);
      this.el.slider.value = String(bpm);
      const fill = ((bpm - CONFIG.MIN_BPM) / (CONFIG.MAX_BPM - CONFIG.MIN_BPM)) * 100;
      this.el.slider.style.setProperty("--fill", `${fill}%`);
      this.el.slider.setAttribute("aria-valuetext", t("bpmAccessible", { bpm }));
    },

    pulseCurrentBpm() {
      const display = this.el.bpmDisplay;
      display.classList.remove("tempo-changed");
      void display.offsetWidth;
      display.classList.add("tempo-changed");
    },

    updateTempoControlAvailability() {
      const locked = this.running && this.state.mode === MODES.SPEEDLOOP;
      [this.el.slider, this.el.minus5, this.el.minus1, this.el.plus1, this.el.plus5, this.el.tapBtn]
        .forEach((control) => { control.disabled = locked; });
      [
        this.el.beatsPerBar, this.el.timerEnabled, this.el.timerMinutes,
        this.el.clickTone, this.el.volume, this.el.countdownEnabled,
        this.el.countdownBeats, this.el.wakeLockEnabled, this.el.subdivisions,
        this.el.accentPattern, this.el.loopStart,
        this.el.loopTarget, this.el.loopMinutes, this.el.loopBars,
        this.el.endurancePracticeSeconds, this.el.enduranceRestSeconds, this.el.enduranceSessions,
      ].forEach((control) => { control.disabled = this.running; });
      this.el.wakeLockEnabled.disabled = this.running || !("wakeLock" in navigator);
      this.el.tabs.forEach((tab) => {
        tab.disabled = this.running;
        tab.title = this.running ? t("stopPlaybackToChangeMode") : "";
      });
      this.el.stickyPlayLabel.textContent = t(this.running ? "stop" : "start");
      this.el.stickyPlayBtn.classList.toggle("running", this.running);
      this.el.stickyPlayBtn.setAttribute("aria-pressed", String(this.running));
      this.el.stickyTapBtn.disabled = this.el.tapBtn.disabled;
      this.el.settingsHint.hidden = !this.running;
    },

    observePlaybackControls() {
      if (!("IntersectionObserver" in window) || !this.el.consoleActions) return;
      const mediaQuery = (typeof window.matchMedia === "function") ? window.matchMedia("(max-width: 759px)") : null;
      if (!mediaQuery) return;
      let actionsVisible = true;
      const update = () => {
        const visible = mediaQuery.matches && !actionsVisible;
        this.el.stickyPlayback.hidden = !visible;
        document.body.classList.toggle("has-sticky-playback", visible);
      };
      const observer = new IntersectionObserver(([entry]) => {
        actionsVisible = entry.isIntersecting && entry.intersectionRatio >= 0.25;
        update();
      }, { threshold: [0, 0.25] });
      observer.observe(this.el.consoleActions);
      if (mediaQuery.addEventListener) mediaQuery.addEventListener("change", update);
      else mediaQuery.addListener(update);
      update();
    },

    updateLoopTempoContext() {
      this.el.tempoTitle.textContent = t(this.state.mode === MODES.SPEEDLOOP ? "manualTempo" : "tempo");
      this.el.loopTempoContext.textContent = t("speedLoopTempoContext", {
        start: this.state.loopStart,
        target: this.state.loopTarget,
      });
      this.el.loopTempoContext.hidden = this.state.mode !== MODES.SPEEDLOOP;
    },

    updateBeatCounter() {
      this.el.meterLabel.textContent = `${this.state.beatsPerBar}/4`;
    },

    renderAccentBeats() {
      if (!this.el.accentBeats) return;
      const row = this.el.accentBeatsRow;
      const isCustom = this.state.accentPattern === "custom";
      if (row) row.hidden = !isCustom;
      if (!isCustom) return;
      const beats = this.state.beatsPerBar;
      if (!Array.isArray(this.state.accentBeats) || this.state.accentBeats.length !== beats) {
        this.state.accentBeats = Array.from({ length: beats }, (_, i) => i === 0);
      }
      this.el.accentBeats.textContent = "";
      for (let i = 0; i < beats; i++) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "accent-beat" + (this.state.accentBeats[i] ? " on" : "");
        btn.textContent = String(i + 1);
        btn.addEventListener("click", () => {
          this.state.accentBeats[i] = !this.state.accentBeats[i];
          btn.classList.toggle("on", this.state.accentBeats[i]);
          this.scheduler.setAccentBeats(this.state.accentBeats);
          this.persist();
        });
        this.el.accentBeats.appendChild(btn);
      }
    },

    renderPresets() {
      if (!this.el.presetSelect) return;
      const select = this.el.presetSelect;
      select.textContent = "";
      const empty = document.createElement("option");      empty.value = "";
      empty.textContent = "—";
      select.appendChild(empty);
      (this.state.presets || []).forEach((preset, index) => {
        const opt = document.createElement("option");
        opt.value = String(index);
        opt.textContent = preset.name;
        select.appendChild(opt);
      });
    },

    renderStreak() {
      if (!this.el.streakLabel) return;
      const days = this.state.streakDays || 0;
      const total = this.state.totalPracticeMinutes || 0;
      this.el.streakLabel.textContent = t("streakDays", { days }) + " · " + t("totalPractice", { minutes: total });
    },

    renderHistory(sessions = window.MetronomeStorage.loadSessions()) {
      this.el.historyList.textContent = "";
      this.el.historyEmpty.hidden = sessions.length > 0;
      this.el.historyClear.hidden = sessions.length === 0;
      sessions.forEach((session) => {
        const item = document.createElement("li");
        const title = document.createElement("strong");
        const details = document.createElement("span");
        const date = new Date(session.startedAt);
        const duration = formatTime(session.durationSec);
        const mode = t(session.mode === MODES.SPEEDLOOP
          ? "speedLoop"
          : session.mode === MODES.ENDURANCE ? "enduranceTraining" : "metronome");
        title.textContent = t("historyEntry", { mode, start: session.startBpm, end: session.endBpm });
        details.textContent = `${date.toLocaleString(this.state.language)} · ${duration}${session.interrupted ? ` · ${t("interrupted")}` : ""}`;
        item.append(title, details);
        this.el.historyList.appendChild(item);
      });
    },

    setWakeLockStatus(key) {
      this.wakeLockMessageKey = key;
      this.el.wakeLockStatus.textContent = key ? t(key) : "";
    },

    setStatus(key, params = {}) {
      this.statusMessageKey = key;
      this.statusMessageParams = params;
      this.el.statusLine.textContent = key ? t(key, params) : "";
    },

    updateLoopPhraseText() {
      this.el.loopHint.textContent = t("rampHint", {
        count: this.state.loopBars,
        unit: t(this.state.loopBars === 1 ? "barUnit" : "barsUnit"),
      });
      if (this.state.mode === MODES.SPEEDLOOP && this.phase === "playing") {
        this.el.phraseLabel.textContent = t("bar", {
          current: Math.min(this.speedLoopBar || 1, this.state.loopBars),
          total: this.state.loopBars,
        });
      }
    },
  });
})();

;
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

;
if (
  "serviceWorker" in navigator &&
  (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")
) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .catch((error) => console.warn("Offline support could not start.", error));
  });
}

let deferredPrompt = null;
const installBtn = document.getElementById("installBtn");
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredPrompt = event;
  if (installBtn) installBtn.hidden = false;
});
if (installBtn) {
  installBtn.addEventListener("click", async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    try { await deferredPrompt.userChoice; } catch { /* ignore */ }
    deferredPrompt = null;
    installBtn.hidden = true;
  });
}
window.addEventListener("appinstalled", () => {
  deferredPrompt = null;
  if (installBtn) installBtn.hidden = true;
});
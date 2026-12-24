// Språk- och UI-konfiguration.
// Byt ut config.js + cards.js för att återanvända motorn till ett annat språk (t.ex. ryska).
window.APP_CONFIG = {
  id: "entrenador_de_espanol_v3",
  title: "Entrenador de español",
  badge: "ES",
  langCode: "es-ES",
  langShort: "ES",
  nativeShort: "SV",
  dailyGoal: 15,
  specialChars: ["á", "é", "í", "ó", "ú", "ñ", "¿", "¡"],
  // Egna bokstäver som inte bara är accentvarianter (t.ex. "ñ" i spanska, "ё" i ryska).
  distinctLetters: ["ñ"],
  storageKey: "entrenador_de_espanol_v3",

  levels: [
    { id: "A1", label: "A1", sub: "Start" },
    { id: "A2", label: "A2", sub: "Vardag" },
    { id: "B1", label: "B1", sub: "Självständig" },
    { id: "all", label: "Todas", sub: "Alla nivåer" }
  ],

  modes: [
    {
      id: "gloskort",
      title: "Gloskort",
      sub: "Ord & fraser – båda språken syns",
      symbol: "▤",
      theme: "vocab",
      hasDirection: true
    },
    {
      id: "emoji",
      title: "Emoji + ord",
      sub: "Substantiv med bild & genus",
      symbol: "◐",
      theme: "masc",
      hasDirection: false
    },
    {
      id: "type",
      title: "Skrivsvar",
      sub: "Träna stavning & accenttecken",
      symbol: "⌨",
      theme: "other",
      hasDirection: false
    },
    {
      id: "drill",
      title: "Mini-verbdrill",
      sub: "Pronomen + verb + tempus",
      symbol: "↻",
      theme: "verb",
      hasDirection: false
    },
    {
      id: "pair",
      title: "Förväxlingspar",
      sub: "ser/estar, por/para, gustar, lo/la",
      symbol: "⇄",
      theme: "pair",
      hasDirection: false
    },
    {
      id: "sentence",
      title: "Meningar & fraser",
      sub: "Hela vardagsfraser med översättning",
      symbol: "💬",
      theme: "sentence",
      hasDirection: true
    }
  ],

  // Etiketter och symboler för ordklasser, genus och övningstyper.
  wordMeta: {
    masc: { label: "el · mask", symbol: "♂" },
    fem: { label: "la · fem", symbol: "♀" },
    nounNeutral: { label: "substantiv", symbol: "■" },
    verb: { label: "verb", symbol: "↻" },
    adj: { label: "adjektiv", symbol: "◈" },
    adv: { label: "adverb", symbol: "◈" },
    expr: { label: "uttryck", symbol: "◈" },
    pair: { label: "par", symbol: "⇄" },
    sentence: { label: "fras", symbol: "💬" },
    trapSuffix: " ⚠"
  },

  ui: {
    menuStepLevel: "1. Nivel · välj nivå",
    menuStepMode: "2. Práctica · välj övning",
    menuBack: "← Menú",
    todayLabel: "Idag",
    dirEsToSv: "ES → SV",
    dirSvToEs: "SV → ES",
    inputPlaceholder: "Respuesta…",
    btnCheck: "Comprobar",
    btnClose: "Cerrar",
    btnSpeak: "🔊 Escuchar",
    btnSpeakExample: "🔊 Escuchar",
    btnHint: "Ledtråd",
    btnExample: "Exempel",
    btnRule: "Regel",
    tapToReveal: "Toca la tarjeta",
    btnAgain: "Otra vez",
    btnAgainSub: "Öva igen",
    btnKnow: "¡Lo sé!",
    btnKnowSub: "Kan det",
    btnAcceptAnyway: "Contar como correcto",
    statusCorrect: "¡Correcto!",
    statusAccepted: "¡Correcto!",
    statusWrong: "Incorrecto",
    almostAccentNote: "Casi… bara accenttecknet saknades.",
    almostDistinctNote: "Casi… ñ är en egen bokstav (kolla ev. accenttecken).",
    youWrotePrefix: "Du skrev: ",
    stressPrefix: "Betoning: ",
    trapNote: "Genusfälla",
    emptyPool: "Inga kort på denna nivå i detta läge.",
    footerText: "es-ES · sparas lokalt i webbläsaren",
    cardsUnit: "kort"
  }
};

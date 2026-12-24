(() => {
  const CFG = window.APP_CONFIG;
  const CARDS = Array.isArray(window.CARDS_DATA) ? window.CARDS_DATA : [];

  if (!CFG || typeof CFG !== "object") {
    const titleEl = document.getElementById("app-title");
    if (titleEl) titleEl.textContent = "Kunde inte ladda config.js";
    return;
  }

  const UI = CFG.ui || {};
  const META = CFG.wordMeta || {};
  const DISTINCT_LETTERS = Array.isArray(CFG.distinctLetters)
    ? CFG.distinctLetters.map(ch => ch.toLowerCase())
    : [];

  function todayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function defaultProgress() {
    return {
      known: {}, // cardId -> true
      todayDate: todayStr(),
      todayCount: 0
    };
  }

  function sanitizeProgress(raw) {
    const base = defaultProgress();
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return base;
    if (raw.known && typeof raw.known === "object" && !Array.isArray(raw.known)) {
      for (const [id, val] of Object.entries(raw.known)) {
        if (val === true) base.known[id] = true;
      }
    }
    base.todayDate = typeof raw.todayDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.todayDate)
      ? raw.todayDate
      : todayStr();
    base.todayCount = Number.isFinite(raw.todayCount) && raw.todayCount >= 0
      ? Math.floor(raw.todayCount)
      : 0;
    return base;
  }

  let progress = loadProgress();
  let selectedLevel = "all";
  let currentMode = null; // "gloskort" | "emoji" | "type" | "drill" | "pair" | "sentence"
  let direction = "es-sv"; // "es-sv" | "sv-es"
  let currentCard = null;
  let answerRevealed = false;
  let lastWrongInput = false;
  let retryQueue = []; // cardIds marked "Otra vez" (shown again after 1–2 cards)
  let recentIds = [];
  let cachedVoices = [];

  const els = {
    viewMenu: document.getElementById("view-menu"),
    viewPractice: document.getElementById("view-practice"),
    badge: document.getElementById("brand-badge"),
    title: document.getElementById("app-title"),
    stepLevelLabel: document.getElementById("step-level-label"),
    stepModeLabel: document.getElementById("step-mode-label"),
    levelGrid: document.getElementById("level-grid"),
    modeGrid: document.getElementById("mode-grid"),
    footerNote: document.getElementById("footer-note"),

    btnMenu: document.getElementById("btn-menu"),
    practiceLevelPill: document.getElementById("practice-level-pill"),
    btnDirToggle: document.getElementById("btn-dir-toggle"),
    statTodayPill: document.getElementById("stat-today-pill"),
    statTodayLabel: document.getElementById("stat-today-label"),
    statToday: document.getElementById("stat-today"),

    stage: document.getElementById("card-stage"),
    typePill: document.getElementById("card-type-pill"),
    levelTag: document.getElementById("card-level-tag"),
    btnSpeakFront: document.getElementById("btn-speak-front"),

    emoji: document.getElementById("card-emoji"),
    subprompt: document.getElementById("card-subprompt"),
    front: document.getElementById("card-front"),
    tapHint: document.getElementById("tap-hint"),

    choicesArea: document.getElementById("choices-area"),
    typeArea: document.getElementById("type-area"),
    answerInput: document.getElementById("answer-input"),
    btnCheck: document.getElementById("btn-check"),
    accentBar: document.getElementById("accent-bar"),

    answerArea: document.getElementById("answer-area"),
    feedbackBanner: document.getElementById("feedback-banner"),
    answerEs: document.getElementById("card-answer-es"),
    btnSpeakBack: document.getElementById("btn-speak-back"),
    stress: document.getElementById("card-stress"),
    answerSv: document.getElementById("card-answer-sv"),
    overrideRow: document.getElementById("override-row"),
    btnAcceptAnyway: document.getElementById("btn-accept-anyway"),

    btnAgain: document.getElementById("btn-again"),
    btnKnow: document.getElementById("btn-know"),
    lblAgain: document.getElementById("lbl-again"),
    lblAgainSub: document.getElementById("lbl-again-sub"),
    lblKnow: document.getElementById("lbl-know"),
    lblKnowSub: document.getElementById("lbl-know-sub"),

    btnHint: document.getElementById("btn-hint"),
    btnExample: document.getElementById("btn-example"),
    btnRule: document.getElementById("btn-rule"),
    panelHint: document.getElementById("panel-hint"),
    panelExample: document.getElementById("panel-example"),
    panelExampleText: document.getElementById("panel-example-text"),
    btnSpeakExample: document.getElementById("btn-speak-example"),
    panelRule: document.getElementById("panel-rule")
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(CFG.storageKey);
      if (!raw) return defaultProgress();
      return sanitizeProgress(JSON.parse(raw));
    } catch (_) {
      return defaultProgress();
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(CFG.storageKey, JSON.stringify(progress));
    } catch (_) {}
  }

  function refreshToday() {
    const t = todayStr();
    if (progress.todayDate !== t) {
      progress.todayDate = t;
      progress.todayCount = 0;
    }
  }

  function updateTodayPill() {
    refreshToday();
    els.statToday.textContent = `${progress.todayCount}/${CFG.dailyGoal}`;
    els.statTodayPill.classList.toggle("goal-met", progress.todayCount >= CFG.dailyGoal);
  }

  function getPoolFor(modeId, levelId) {
    return CARDS.filter(c => {
      if (levelId !== "all" && c.level !== levelId) return false;
      if (modeId === "gloskort") return c.type === "vocab";
      if (modeId === "emoji") return c.type === "vocab" && Boolean(c.emoji);
      if (modeId === "type") return c.type === "vocab" || c.type === "sentence";
      if (modeId === "drill") return c.type === "verb";
      if (modeId === "pair") return c.type === "pair";
      if (modeId === "sentence") return c.type === "sentence";
      return false;
    });
  }

  function getModeObj(modeId) {
    return (CFG.modes || []).find(m => m.id === modeId) || null;
  }

  function isTapRevealMode() {
    return currentMode === "gloskort" || currentMode === "emoji" || currentMode === "sentence";
  }

  function isSpanishFront() {
    if (!currentCard) return false;
    if (currentMode === "emoji") return true;
    if (currentMode === "gloskort" || currentMode === "sentence") return direction === "es-sv";
    return false;
  }

  function shouldMaskGenderOnFront(card) {
    if (!card || card.pos !== "noun" || answerRevealed) return false;
    // Hide stormblå/terrakotta border when the user must produce the article themselves.
    return currentMode === "type" || (currentMode === "gloskort" && direction === "sv-es");
  }

  function getCardVisual(card) {
    if (!card) return { theme: "neutral", label: "", symbol: "" };

    if (shouldMaskGenderOnFront(card)) {
      const m = META.nounNeutral || { label: "substantiv", symbol: "■" };
      return { theme: "neutral", label: `${m.symbol} ${m.label}`, symbol: m.symbol };
    }

    const trap = card.genderTrap ? (META.trapSuffix || " ⚠") : "";
    if (card.pos === "noun" && card.gender === "m") {
      const m = META.masc || { label: "el · mask", symbol: "♂" };
      return { theme: "masc", label: `${m.symbol} ${m.label}${trap}`, symbol: m.symbol };
    }
    if (card.pos === "noun" && card.gender === "f") {
      const m = META.fem || { label: "la · fem", symbol: "♀" };
      return { theme: "fem", label: `${m.symbol} ${m.label}${trap}`, symbol: m.symbol };
    }
    if (card.pos === "verb" || card.type === "verb") {
      const m = META.verb || { label: "verb", symbol: "↻" };
      return { theme: "verb", label: `${m.symbol} ${m.label}`, symbol: m.symbol };
    }
    if (card.pos === "pair" || card.type === "pair") {
      const m = META.pair || { label: "par", symbol: "⇄" };
      return { theme: "pair", label: `${m.symbol} ${card.pairLabel || m.label}`, symbol: m.symbol };
    }
    if (card.pos === "sentence" || card.type === "sentence") {
      const m = META.sentence || { label: "fras", symbol: "💬" };
      return { theme: "sentence", label: `${m.symbol} ${m.label}`, symbol: m.symbol };
    }
    const m = META[card.pos] || META.adj || { label: "ord", symbol: "◈" };
    return { theme: "other", label: `${m.symbol} ${m.label}`, symbol: m.symbol };
  }

  function applyCardTheme(card) {
    const vis = getCardVisual(card);
    els.stage.classList.remove(
      "theme-neutral", "theme-masc", "theme-fem",
      "theme-verb", "theme-other", "theme-pair", "theme-sentence"
    );
    els.stage.classList.add(`theme-${vis.theme}`);
    els.typePill.textContent = vis.label;
  }

  function showMenu() {
    currentMode = null;
    els.viewPractice.classList.add("hidden");
    els.viewMenu.classList.remove("hidden");
    renderMenu();
  }

  function startMode(modeId) {
    const pool = getPoolFor(modeId, selectedLevel);
    if (!pool.length) return;
    currentMode = modeId;
    retryQueue = [];
    recentIds = [];
    if (modeId === "emoji") direction = "es-sv";

    els.viewMenu.classList.add("hidden");
    els.viewPractice.classList.remove("hidden");

    const lvlObj = (CFG.levels || []).find(l => l.id === selectedLevel);
    els.practiceLevelPill.textContent = lvlObj ? lvlObj.label : selectedLevel;

    const modeObj = getModeObj(modeId);
    els.btnDirToggle.classList.toggle("hidden", !(modeObj && modeObj.hasDirection));
    updateDirButton();
    updateTodayPill();
    pickNextCard();
  }

  function updateDirButton() {
    els.btnDirToggle.textContent = direction === "es-sv"
      ? (UI.dirEsToSv || "ES → SV")
      : (UI.dirSvToEs || "SV → ES");
  }

  function renderMenu() {
    els.levelGrid.innerHTML = "";
    (CFG.levels || []).forEach(lvl => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "level-btn" + (lvl.id === selectedLevel ? " active" : "");
      const st = document.createElement("strong");
      st.textContent = lvl.label;
      const sm = document.createElement("small");
      sm.textContent = lvl.sub;
      btn.appendChild(st);
      btn.appendChild(sm);
      btn.addEventListener("click", () => {
        selectedLevel = lvl.id;
        renderMenu();
      });
      els.levelGrid.appendChild(btn);
    });

    els.modeGrid.innerHTML = "";
    (CFG.modes || []).forEach(m => {
      const count = getPoolFor(m.id, selectedLevel).length;
      const card = document.createElement("button");
      card.type = "button";
      card.className = "mode-card";
      card.dataset.theme = m.theme;
      card.disabled = count === 0;

      const top = document.createElement("div");
      top.className = "mode-card-top";
      const sym = document.createElement("span");
      sym.className = "mode-symbol";
      sym.textContent = m.symbol;
      const cnt = document.createElement("span");
      cnt.className = "mode-count";
      cnt.textContent = `${count} ${UI.cardsUnit || "kort"}`;
      top.appendChild(sym);
      top.appendChild(cnt);

      const title = document.createElement("span");
      title.className = "mode-title";
      title.textContent = m.title;

      const sub = document.createElement("span");
      sub.className = "mode-sub";
      sub.textContent = m.sub;

      card.appendChild(top);
      card.appendChild(title);
      card.appendChild(sub);

      card.addEventListener("click", () => startMode(m.id));
      els.modeGrid.appendChild(card);
    });
  }

  function pickNextCard() {
    const pool = getPoolFor(currentMode, selectedLevel);
    if (!pool.length) {
      currentCard = null;
      els.front.textContent = UI.emptyPool || "Inga kort matchar nivån.";
      els.emoji.classList.add("hidden");
      els.subprompt.classList.add("hidden");
      els.tapHint.classList.add("hidden");
      els.choicesArea.classList.add("hidden");
      els.typeArea.classList.add("hidden");
      els.answerArea.classList.add("hidden");
      els.btnSpeakFront.classList.add("hidden");
      return;
    }

    // 1. Check retryQueue for cards not shown in the last 1–2 turns.
    let chosen = null;
    for (let i = 0; i < retryQueue.length; i++) {
      const qId = retryQueue[i];
      const match = pool.find(c => c.id === qId);
      if (match && !recentIds.includes(qId)) {
        chosen = match;
        retryQueue.splice(i, 1);
        break;
      }
    }

    // 2. Otherwise prefer cards not yet marked "¡Lo sé!".
    if (!chosen) {
      let unseen = pool.filter(c => !progress.known[c.id]);
      if (unseen.length > 1) {
        const freshUnseen = unseen.filter(c => !recentIds.includes(c.id));
        if (freshUnseen.length) unseen = freshUnseen;
      }
      if (unseen.length) {
        chosen = unseen[Math.floor(Math.random() * unseen.length)];
      }
    }

    // 3. Fallback: cycle through retryQueue or all cards in pool.
    if (!chosen && retryQueue.length) {
      const qId = retryQueue.shift();
      chosen = pool.find(c => c.id === qId) || null;
    }
    if (!chosen) {
      let candidates = pool;
      if (currentCard && candidates.length > 1) {
        candidates = candidates.filter(c => c.id !== currentCard.id);
      }
      chosen = candidates[Math.floor(Math.random() * candidates.length)];
    }

    currentCard = chosen;
    renderCard();
  }

  function resetScaffolding() {
    [
      [els.btnHint, els.panelHint],
      [els.btnExample, els.panelExample],
      [els.btnRule, els.panelRule]
    ].forEach(([btn, panel]) => {
      btn.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
      panel.classList.add("hidden");
    });
  }

  function extractTargetExample(example) {
    if (!example) return "";
    const idx = example.indexOf(" (");
    return (idx !== -1 ? example.slice(0, idx) : example).trim();
  }

  function getBackSpanish(card) {
    return card.fullAnswer || card.answer;
  }

  function getBackSwedish(card) {
    if (card.type === "pair") return card.translation || "";
    if (card.type === "verb") return card.svMeaning || "";
    return card.front;
  }

  function renderCard() {
    if (!currentCard) return;
    answerRevealed = false;
    lastWrongInput = false;
    resetScaffolding();
    applyCardTheme(currentCard);

    els.levelTag.textContent = currentCard.level;
    els.stage.classList.toggle("tappable", isTapRevealMode());

    // Front listen button: ONLY visible when the front side shows a clean Spanish word/phrase!
    const showFrontSpeak = isSpanishFront() && ("speechSynthesis" in window);
    els.btnSpeakFront.classList.toggle("hidden", !showFrontSpeak);
    els.btnSpeakFront.textContent = UI.btnSpeak || "🔊 Escuchar";

    // Emoji
    if (currentMode === "emoji" && currentCard.emoji) {
      els.emoji.textContent = currentCard.emoji;
      els.emoji.classList.remove("hidden");
    } else {
      els.emoji.classList.add("hidden");
    }

    // Subprompt & front text
    if (currentMode === "drill" && currentCard.type === "verb") {
      els.subprompt.textContent = `${currentCard.tense} · ${currentCard.infinitive}`;
      els.subprompt.classList.remove("hidden");
      els.front.textContent = currentCard.pronoun;
    } else if (currentMode === "pair") {
      els.subprompt.textContent = currentCard.pairLabel || "";
      els.subprompt.classList.toggle("hidden", !currentCard.pairLabel);
      els.front.textContent = currentCard.front;
    } else if (isSpanishFront()) {
      els.subprompt.classList.add("hidden");
      els.front.textContent = currentCard.answer;
    } else {
      els.subprompt.classList.add("hidden");
      els.front.textContent = currentCard.front;
    }

    // Tap hint only before reveal on tap-to-reveal modes
    if (isTapRevealMode()) {
      els.tapHint.textContent = UI.tapToReveal || "Toca la tarjeta";
      els.tapHint.classList.remove("hidden");
    } else {
      els.tapHint.classList.add("hidden");
    }

    // Scaffolding panels
    els.panelHint.textContent = currentCard.hint || "";
    const exText = currentCard.example || "";
    els.panelExampleText.textContent = exText;
    const exSpeak = extractTargetExample(currentCard.example);
    els.btnSpeakExample.classList.toggle("hidden", !exSpeak || !("speechSynthesis" in window));
    els.panelRule.textContent = currentCard.rule || "";

    els.btnHint.classList.toggle("hidden", !currentCard.hint);
    els.btnExample.classList.toggle("hidden", !currentCard.example);
    els.btnRule.classList.toggle("hidden", !currentCard.rule);

    // Answer block content (kept hidden until revealed)
    els.answerArea.classList.add("hidden");
    els.feedbackBanner.classList.add("hidden");
    els.overrideRow.classList.add("hidden");

    const backEs = getBackSpanish(currentCard);
    els.answerEs.textContent = backEs;
    els.btnSpeakBack.classList.toggle("hidden", !("speechSynthesis" in window));

    if (currentCard.stress) {
      const prefix = currentCard.type === "pair"
        ? `Betoning på «${currentCard.answer}»: `
        : (UI.stressPrefix || "Betoning: ");
      els.stress.textContent = `${prefix}${currentCard.stress}`;
      els.stress.classList.remove("hidden");
    } else {
      els.stress.classList.add("hidden");
    }

    const backSv = getBackSwedish(currentCard);
    els.answerSv.textContent = backSv;
    els.answerSv.classList.toggle("hidden", !backSv);

    // Interactive controls per mode
    if (currentMode === "pair") {
      els.choicesArea.classList.remove("hidden");
      els.typeArea.classList.add("hidden");
      renderChoices();
    } else if (currentMode === "type" || currentMode === "drill") {
      els.choicesArea.classList.add("hidden");
      els.typeArea.classList.remove("hidden");
      els.answerInput.value = "";
      if (window.matchMedia && window.matchMedia("(pointer: fine)").matches) {
        els.answerInput.focus();
      }
    } else {
      els.choicesArea.classList.add("hidden");
      els.typeArea.classList.add("hidden");
    }
  }

  function renderChoices() {
    els.choicesArea.innerHTML = "";
    const list = Array.isArray(currentCard.choices) ? currentCard.choices : [];
    list.forEach(choice => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      btn.textContent = choice;
      btn.addEventListener("click", () => handlePairChoice(choice, btn));
      els.choicesArea.appendChild(btn);
    });
  }

  function handlePairChoice(choice, clickedBtn) {
    if (!currentCard || answerRevealed) return;
    const isCorrect = normalizeText(choice, "none") === normalizeText(currentCard.answer, "none");

    Array.from(els.choicesArea.querySelectorAll(".choice-btn")).forEach(b => {
      b.disabled = true;
      if (normalizeText(b.textContent, "none") === normalizeText(currentCard.answer, "none")) {
        b.classList.add("picked-ok");
      }
    });
    if (!isCorrect) clickedBtn.classList.add("picked-wrong");

    revealAnswer();
    showFeedback(isCorrect ? "ok" : "wrong", choice);
    speak(getBackSpanish(currentCard));
  }

  function revealAnswer() {
    if (!currentCard || answerRevealed) return;
    answerRevealed = true;
    els.stage.classList.remove("tappable");
    els.tapHint.classList.add("hidden");
    applyCardTheme(currentCard);
    els.answerArea.classList.remove("hidden");
  }

  function normalizeText(str, stripMode) {
    let s = String(str || "")
      .toLowerCase()
      .replace(/[¿¡?!.,;:()«»"“”'’]/g, "")
      .replace(/\s+/g, " ")
      .trim();

    if (stripMode === "accentsOnly") {
      const placeholders = [];
      DISTINCT_LETTERS.forEach((ch, idx) => {
        const token = `\uE000${idx}\uE001`;
        placeholders.push([token, ch]);
        s = s.split(ch).join(token);
      });
      s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      placeholders.forEach(([token, ch]) => {
        s = s.split(token).join(ch);
      });
    } else if (stripMode === "all") {
      s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }
    return s;
  }

  function showFeedback(kind, rawInput) {
    els.feedbackBanner.classList.remove("hidden", "ok", "almost", "wrong");
    if (kind === "ok") {
      lastWrongInput = false;
      els.feedbackBanner.textContent = UI.statusCorrect || "¡Correcto!";
      els.feedbackBanner.classList.add("ok");
      els.overrideRow.classList.add("hidden");
    } else if (kind === "almostAccent") {
      lastWrongInput = false;
      els.feedbackBanner.textContent = UI.almostAccentNote || "Casi…";
      els.feedbackBanner.classList.add("almost");
      els.overrideRow.classList.add("hidden");
    } else if (kind === "almostDistinct") {
      lastWrongInput = false;
      els.feedbackBanner.textContent = UI.almostDistinctNote || "Casi…";
      els.feedbackBanner.classList.add("almost");
      els.overrideRow.classList.add("hidden");
    } else {
      lastWrongInput = currentMode === "type" || currentMode === "drill";
      els.feedbackBanner.textContent = `${UI.statusWrong || "Incorrecto"} · ${UI.youWrotePrefix || "Du skrev: "}«${rawInput}»`;
      els.feedbackBanner.classList.add("wrong");
      els.overrideRow.classList.toggle("hidden", !lastWrongInput);
    }
  }

  function checkTypedAnswer() {
    if (!currentCard || answerRevealed) return;
    const raw = els.answerInput.value.trim();
    if (!raw) return;

    const candidates = [currentCard.answer, ...(Array.isArray(currentCard.accept) ? currentCard.accept : [])];
    const normExact = normalizeText(raw, "none");
    const normAccents = normalizeText(raw, "accentsOnly");
    const normAll = normalizeText(raw, "all");

    let result = "wrong";
    if (candidates.some(c => normalizeText(c, "none") === normExact)) {
      result = "ok";
    } else if (candidates.some(c => normalizeText(c, "accentsOnly") === normAccents)) {
      result = "almostAccent";
    } else if (candidates.some(c => normalizeText(c, "all") === normAll)) {
      result = "almostDistinct";
    }

    revealAnswer();
    showFeedback(result, raw);
    if (result !== "wrong") {
      speak(getBackSpanish(currentCard));
    }
  }

  function rateCard(known) {
    if (!currentCard) return;
    const id = currentCard.id;

    if (known) {
      progress.known[id] = true;
      retryQueue = retryQueue.filter(qId => qId !== id);
    } else {
      delete progress.known[id];
      if (!retryQueue.includes(id)) retryQueue.push(id);
    }

    recentIds.push(id);
    if (recentIds.length > 2) recentIds.shift();

    refreshToday();
    progress.todayCount += 1;
    saveProgress();
    updateTodayPill();
    pickNextCard();
  }

  function refreshVoices() {
    if (!("speechSynthesis" in window)) return;
    try {
      cachedVoices = window.speechSynthesis.getVoices() || [];
    } catch (_) {
      cachedVoices = [];
    }
  }

  function speak(text) {
    if (!text || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      if (!cachedVoices.length) refreshVoices();
      const target = String(CFG.langCode || "").replace("_", "-").toLowerCase();
      const baseLang = target.split("-")[0];
      const match =
        cachedVoices.find(v => v.lang && v.lang.replace("_", "-").toLowerCase() === target) ||
        cachedVoices.find(v => v.lang && v.lang.replace("_", "-").toLowerCase().startsWith(target)) ||
        cachedVoices.find(v => v.lang && v.lang.replace("_", "-").toLowerCase().startsWith(baseLang));

      const u = new SpeechSynthesisUtterance(text);
      u.lang = CFG.langCode;
      u.rate = 0.92;
      if (match) u.voice = match;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  function insertCharAtCursor(input, ch) {
    const start = typeof input.selectionStart === "number" ? input.selectionStart : input.value.length;
    const end = typeof input.selectionEnd === "number" ? input.selectionEnd : input.value.length;
    input.value = input.value.slice(0, start) + ch + input.value.slice(end);
    input.focus();
    input.setSelectionRange(start + ch.length, start + ch.length);
  }

  function initUI() {
    document.title = CFG.title;
    els.badge.textContent = CFG.badge;
    els.title.textContent = CFG.title;
    els.stepLevelLabel.textContent = UI.menuStepLevel || "1. Nivel";
    els.stepModeLabel.textContent = UI.menuStepMode || "2. Práctica";
    els.footerNote.textContent = UI.footerText || "";

    els.btnMenu.textContent = UI.menuBack || "← Menú";
    els.statTodayLabel.textContent = UI.todayLabel || "Idag";
    els.answerInput.placeholder = UI.inputPlaceholder || "Respuesta…";
    els.btnCheck.textContent = UI.btnCheck || "Comprobar";
    els.btnAcceptAnyway.textContent = UI.btnAcceptAnyway || "Contar como correcto";
    els.lblAgain.textContent = UI.btnAgain || "Otra vez";
    els.lblAgainSub.textContent = UI.btnAgainSub || "Öva igen";
    els.lblKnow.textContent = UI.btnKnow || "¡Lo sé!";
    els.lblKnowSub.textContent = UI.btnKnowSub || "Kan det";
    els.btnHint.textContent = UI.btnHint || "Ledtråd";
    els.btnExample.textContent = UI.btnExample || "Exempel";
    els.btnRule.textContent = UI.btnRule || "Regel";

    els.accentBar.innerHTML = "";
    (CFG.specialChars || []).forEach(ch => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "accent-key";
      b.textContent = ch;
      b.addEventListener("click", () => insertCharAtCursor(els.answerInput, ch));
      els.accentBar.appendChild(b);
    });

    if ("speechSynthesis" in window) {
      refreshVoices();
      if (typeof window.speechSynthesis.addEventListener === "function") {
        window.speechSynthesis.addEventListener("voiceschanged", refreshVoices);
      }
    }

    els.btnMenu.addEventListener("click", showMenu);

    els.btnDirToggle.addEventListener("click", () => {
      direction = direction === "es-sv" ? "sv-es" : "es-sv";
      updateDirButton();
      if (currentCard) renderCard();
    });

    // Tap card to reveal in Gloskort / Emoji / Meningar
    els.stage.addEventListener("click", e => {
      if (!isTapRevealMode() || answerRevealed || !currentCard) return;
      if (e.target.closest("button, input, a, .info-panel, .answer-area")) return;
      revealAnswer();
    });

    els.btnSpeakFront.addEventListener("click", e => {
      e.stopPropagation();
      if (currentCard && isSpanishFront()) speak(currentCard.answer);
    });

    els.btnSpeakBack.addEventListener("click", e => {
      e.stopPropagation();
      if (currentCard) speak(getBackSpanish(currentCard));
    });

    els.btnSpeakExample.addEventListener("click", e => {
      e.stopPropagation();
      if (currentCard && currentCard.example) {
        speak(extractTargetExample(currentCard.example));
      }
    });

    els.btnCheck.addEventListener("click", checkTypedAnswer);
    els.answerInput.addEventListener("keydown", e => {
      if (e.key === "Enter" && !answerRevealed) checkTypedAnswer();
    });

    els.btnAcceptAnyway.addEventListener("click", () => {
      if (lastWrongInput && currentCard) {
        showFeedback("ok", "");
        speak(getBackSpanish(currentCard));
      }
    });

    els.btnAgain.addEventListener("click", () => rateCard(false));
    els.btnKnow.addEventListener("click", () => rateCard(true));

    const togglePanel = (btn, panel) => {
      const isHidden = panel.classList.toggle("hidden");
      btn.classList.toggle("open", !isHidden);
      btn.setAttribute("aria-expanded", String(!isHidden));
    };
    els.btnHint.addEventListener("click", e => { e.stopPropagation(); togglePanel(els.btnHint, els.panelHint); });
    els.btnExample.addEventListener("click", e => { e.stopPropagation(); togglePanel(els.btnExample, els.panelExample); });
    els.btnRule.addEventListener("click", e => { e.stopPropagation(); togglePanel(els.btnRule, els.panelRule); });

    updateTodayPill();
    showMenu();
  }

  initUI();
})();

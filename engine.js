(() => {
  const CFG = window.APP_CONFIG;
  const CARDS = Array.isArray(window.CARDS_DATA) ? window.CARDS_DATA : [];

  if (!CFG || typeof CFG !== "object") {
    const titleEl = document.getElementById("app-title");
    if (titleEl) titleEl.textContent = "Kunde inte ladda config.js";
    return;
  }

  const DAY_MS = 24 * 60 * 60 * 1000;
  const UI = CFG.ui || {};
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

  function dateDiffDays(aStr, bStr) {
    const [ay, am, ad] = aStr.split("-").map(Number);
    const [by, bm, bd] = bStr.split("-").map(Number);
    if ([ay, am, ad, by, bm, bd].some(n => !Number.isFinite(n))) return 0;
    const utcA = Date.UTC(ay, am - 1, ad);
    const utcB = Date.UTC(by, bm - 1, bd);
    return Math.round((utcB - utcA) / DAY_MS);
  }

  function defaultProgress() {
    return {
      srs: {}, // cardId -> { reps, interval, ease, due }
      streak: 0,
      lastStudyDate: "",
      todayDate: todayStr(),
      todayCount: 0
    };
  }

  function sanitizeProgress(raw) {
    const base = defaultProgress();
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return base;
    if (raw.srs && typeof raw.srs === "object" && !Array.isArray(raw.srs)) {
      for (const [id, rec] of Object.entries(raw.srs)) {
        if (!rec || typeof rec !== "object" || Array.isArray(rec)) continue;
        const reps = Number.isFinite(rec.reps) && rec.reps >= 0 ? Math.floor(rec.reps) : 0;
        const interval = Number.isFinite(rec.interval) && rec.interval >= 0 ? Math.floor(rec.interval) : 0;
        const ease = Number.isFinite(rec.ease) ? Math.min(3.0, Math.max(1.3, rec.ease)) : 2.5;
        const due = Number.isFinite(rec.due) && rec.due >= 0 ? rec.due : 0;
        base.srs[id] = { reps, interval, ease, due };
      }
    }
    base.streak = Number.isFinite(raw.streak) && raw.streak >= 0 ? Math.floor(raw.streak) : 0;
    base.lastStudyDate = typeof raw.lastStudyDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.lastStudyDate)
      ? raw.lastStudyDate
      : "";
    base.todayDate = typeof raw.todayDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.todayDate)
      ? raw.todayDate
      : todayStr();
    base.todayCount = Number.isFinite(raw.todayCount) && raw.todayCount >= 0 ? Math.floor(raw.todayCount) : 0;
    return base;
  }

  let progress = loadProgress();
  let mode = "flashcard"; // "flashcard" | "type" | "drill"
  let filterCat = "all";
  let filterLevel = "all";
  let currentCard = null;
  let answerRevealed = false;
  let lastWrongInput = false;
  let recentIds = [];
  let resetConfirmTimer = null;
  let cachedVoices = [];

  const els = {
    badge: document.getElementById("brand-badge"),
    title: document.getElementById("app-title"),
    subtitle: document.getElementById("app-subtitle"),
    statDueLabel: document.getElementById("stat-due-label"),
    statDue: document.getElementById("stat-due"),
    statTodayPill: document.getElementById("stat-today-pill"),
    statTodayLabel: document.getElementById("stat-today-label"),
    statToday: document.getElementById("stat-today"),
    statStreakLabel: document.getElementById("stat-streak-label"),
    statStreak: document.getElementById("stat-streak"),
    tabFlashcard: document.getElementById("tab-flashcard"),
    tabType: document.getElementById("tab-type"),
    tabDrill: document.getElementById("tab-drill"),
    filterCat: document.getElementById("filter-category"),
    filterLevel: document.getElementById("filter-level"),
    catPill: document.getElementById("card-cat-pill"),
    levelTag: document.getElementById("card-level-tag"),
    srsTag: document.getElementById("card-srs-tag"),
    btnSpeak: document.getElementById("btn-speak"),
    subprompt: document.getElementById("card-subprompt"),
    front: document.getElementById("card-front"),
    btnHint: document.getElementById("btn-hint"),
    btnExample: document.getElementById("btn-example"),
    btnRule: document.getElementById("btn-rule"),
    panelHint: document.getElementById("panel-hint"),
    panelExample: document.getElementById("panel-example"),
    panelExampleText: document.getElementById("panel-example-text"),
    btnSpeakExample: document.getElementById("btn-speak-example"),
    panelRule: document.getElementById("panel-rule"),
    typeArea: document.getElementById("type-area"),
    answerInput: document.getElementById("answer-input"),
    btnCheck: document.getElementById("btn-check"),
    accentHint: document.getElementById("accent-hint"),
    accentBar: document.getElementById("accent-bar"),
    flipArea: document.getElementById("flip-area"),
    btnShowAnswer: document.getElementById("btn-show-answer"),
    answerArea: document.getElementById("answer-area"),
    feedbackBanner: document.getElementById("feedback-banner"),
    cardAnswer: document.getElementById("card-answer"),
    cardStress: document.getElementById("card-stress"),
    overrideRow: document.getElementById("override-row"),
    btnAcceptAnyway: document.getElementById("btn-accept-anyway"),
    ratePrompt: document.getElementById("rate-prompt"),
    lblAgainTitle: document.getElementById("lbl-again-title"),
    lblAgainSub: document.getElementById("lbl-again-sub"),
    lblHardTitle: document.getElementById("lbl-hard-title"),
    lblHard: document.getElementById("lbl-hard"),
    lblGoodTitle: document.getElementById("lbl-good-title"),
    lblGood: document.getElementById("lbl-good"),
    lblEasyTitle: document.getElementById("lbl-easy-title"),
    lblEasy: document.getElementById("lbl-easy"),
    btnFullscreen: document.getElementById("btn-fullscreen"),
    btnSync: document.getElementById("btn-sync"),
    syncModal: document.getElementById("sync-modal"),
    btnCloseSync: document.getElementById("btn-close-sync"),
    syncCode: document.getElementById("sync-code"),
    btnExport: document.getElementById("btn-export"),
    btnImport: document.getElementById("btn-import"),
    btnResetData: document.getElementById("btn-reset-data"),
    syncFeedback: document.getElementById("sync-feedback"),
    footerNote: document.getElementById("footer-note")
  };

  function formatDays(days) {
    return `${days} ${days === 1 ? (UI.daySingular || "dag") : (UI.dayPlural || "dagar")}`;
  }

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

  function refreshStreakForToday() {
    const t = todayStr();
    if (progress.todayDate !== t) {
      progress.todayDate = t;
      progress.todayCount = 0;
    }
    if (progress.lastStudyDate) {
      const diffDays = dateDiffDays(progress.lastStudyDate, t);
      if (diffDays > 1) {
        progress.streak = 0;
      }
    }
  }

  function recordStudyCompletion() {
    const t = todayStr();
    refreshStreakForToday();
    progress.todayCount += 1;
    if (progress.lastStudyDate !== t) {
      if (progress.lastStudyDate) {
        const diffDays = dateDiffDays(progress.lastStudyDate, t);
        progress.streak = diffDays === 1 ? progress.streak + 1 : 1;
      } else {
        progress.streak = 1;
      }
      progress.lastStudyDate = t;
    }
    saveProgress();
  }

  function getPool() {
    return CARDS.filter(c => {
      if (mode === "drill" && c.type !== "verb") return false;
      if (mode !== "drill" && filterCat !== "all" && c.category !== filterCat) return false;
      if (filterLevel !== "all" && c.level !== filterLevel) return false;
      return true;
    });
  }

  function isDue(cardId) {
    const rec = progress.srs[cardId];
    if (!rec) return false;
    return rec.due <= Date.now();
  }

  function computeNextIntervals(cardId) {
    const rec = progress.srs[cardId] || { reps: 0, interval: 0, ease: 2.5, due: 0 };
    const good = rec.reps === 0 ? 3 : Math.max(2, Math.round(rec.interval * rec.ease));
    const easy = rec.reps === 0 ? 6 : Math.max(4, Math.round(rec.interval * rec.ease * 1.3));
    return { good, easy };
  }

  function applySrs(cardId, quality) {
    const now = Date.now();
    const rec = progress.srs[cardId] || { reps: 0, interval: 0, ease: 2.5, due: 0 };
    if (quality === 1) {
      rec.reps = 0;
      rec.interval = 0;
      rec.ease = Math.max(1.3, rec.ease - 0.2);
      // Mark as due immediately so "Att repetera nu" stays accurate;
      // recentIds delays showing it back-to-back in pickNextCard().
      rec.due = now;
    } else if (quality === 2) {
      rec.reps = Math.max(1, rec.reps);
      rec.interval = 1;
      rec.ease = Math.max(1.3, rec.ease - 0.12);
      rec.due = now + DAY_MS;
    } else if (quality === 3) {
      rec.interval = rec.reps === 0 ? 3 : Math.max(2, Math.round(rec.interval * rec.ease));
      rec.reps += 1;
      rec.due = now + rec.interval * DAY_MS;
    } else {
      rec.interval = rec.reps === 0 ? 6 : Math.max(4, Math.round(rec.interval * rec.ease * 1.3));
      rec.reps += 1;
      rec.ease = Math.min(3.0, rec.ease + 0.1);
      rec.due = now + rec.interval * DAY_MS;
    }
    progress.srs[cardId] = rec;

    recentIds.push(cardId);
    if (recentIds.length > 2) recentIds.shift();

    recordStudyCompletion();
    updateStats();
    pickNextCard();
  }

  function updateStats() {
    refreshStreakForToday();
    const dueCount = CARDS.filter(c => isDue(c.id)).length;
    els.statDue.textContent = dueCount;
    els.statToday.textContent = `${progress.todayCount}/${CFG.dailyGoal}`;
    els.statTodayPill.classList.toggle("goal-met", progress.todayCount >= CFG.dailyGoal);
    els.statStreak.textContent = formatDays(progress.streak);
  }

  function pickNextCard() {
    const pool = getPool();
    if (!pool.length) {
      currentCard = null;
      answerRevealed = false;
      els.front.textContent = UI.emptyPool || "Inga kort matchar filtret.";
      els.catPill.textContent = "";
      els.levelTag.textContent = "";
      els.srsTag.textContent = "";
      els.btnSpeak.disabled = true;
      els.btnSpeak.textContent = UI.btnSpeakLocked || "🔊 Efter svar";
      els.subprompt.classList.add("hidden");
      els.flipArea.classList.add("hidden");
      els.typeArea.classList.add("hidden");
      els.answerArea.classList.add("hidden");
      resetScaffolding();
      return;
    }

    const due = pool.filter(c => isDue(c.id));
    const unseen = pool.filter(c => !progress.srs[c.id]);

    // Prefer non-recent due cards; otherwise unseen cards; otherwise any due; otherwise pool.
    const freshDue = due.filter(c => !recentIds.includes(c.id));
    let candidates;
    if (freshDue.length) {
      candidates = freshDue;
    } else if (unseen.length) {
      candidates = unseen;
    } else if (due.length) {
      candidates = due;
    } else {
      candidates = pool;
    }

    if (currentCard && candidates.length > 1) {
      const filtered = candidates.filter(c => c.id !== currentCard.id);
      if (filtered.length) candidates = filtered;
    }

    currentCard = candidates[Math.floor(Math.random() * candidates.length)];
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

  function setSpeakUnlocked(unlocked) {
    els.btnSpeak.disabled = !unlocked;
    els.btnSpeak.textContent = unlocked
      ? (UI.btnSpeak || "🔊 Lyssna")
      : (UI.btnSpeakLocked || "🔊 Efter svar");
  }

  function renderCard() {
    if (!currentCard) return;
    answerRevealed = false;
    lastWrongInput = false;
    resetScaffolding();
    setSpeakUnlocked(false);

    const catObj = CFG.categories.find(c => c.id === currentCard.category);
    els.catPill.textContent = catObj ? catObj.label : currentCard.category;
    els.levelTag.textContent = currentCard.level;

    const rec = progress.srs[currentCard.id];
    if (!rec) {
      els.srsTag.textContent = UI.srsNew || "Nytt kort";
    } else if (rec.due <= Date.now()) {
      els.srsTag.textContent = UI.srsDue || "Dags att repetera";
    } else {
      const days = Math.max(1, Math.round((rec.due - Date.now()) / DAY_MS));
      els.srsTag.textContent = `${UI.srsNextPrefix || "Nästa: om "}${days} d`;
    }

    if (mode === "drill" && currentCard.type === "verb") {
      els.subprompt.textContent = `${currentCard.tense} · ${currentCard.infinitive}`;
      els.subprompt.classList.remove("hidden");
      els.front.textContent = currentCard.pronoun;
    } else {
      els.subprompt.classList.add("hidden");
      els.front.textContent = currentCard.front;
    }

    els.panelHint.textContent = currentCard.hint || UI.noHint || "";
    const exText = currentCard.example || UI.noExample || "";
    els.panelExampleText.textContent = exText;
    const exSpeak = extractTargetExample(currentCard.example);
    els.btnSpeakExample.classList.toggle("hidden", !exSpeak || !("speechSynthesis" in window));
    els.panelRule.textContent = currentCard.rule || UI.noRule || "";

    els.answerArea.classList.add("hidden");
    els.feedbackBanner.classList.add("hidden");
    els.overrideRow.classList.add("hidden");
    els.cardAnswer.textContent = currentCard.answer;
    els.cardStress.textContent = currentCard.stress ? `${UI.stressPrefix || "Betoning: "}${currentCard.stress}` : "";

    const { good, easy } = computeNextIntervals(currentCard.id);
    els.lblHard.textContent = formatDays(1);
    els.lblGood.textContent = formatDays(good);
    els.lblEasy.textContent = formatDays(easy);

    if (mode === "flashcard") {
      els.flipArea.classList.remove("hidden");
      els.typeArea.classList.add("hidden");
    } else {
      els.flipArea.classList.add("hidden");
      els.typeArea.classList.remove("hidden");
      els.answerInput.value = "";
      // Avoid forcing the iOS software keyboard jump on touch-only screens.
      if (window.matchMedia && window.matchMedia("(pointer: fine)").matches) {
        els.answerInput.focus();
      }
    }
  }

  function normalizeText(str, stripMode) {
    let s = String(str || "")
      .toLowerCase()
      .replace(/[¿¡?!.,;:()«»"“”'’]/g, "")
      .replace(/\s+/g, " ")
      .trim();

    if (stripMode === "accentsOnly") {
      // Preserve distinct letters (e.g. Spanish "ñ") so missing "ñ" gives specific feedback.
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

  function revealAnswer() {
    answerRevealed = true;
    els.answerArea.classList.remove("hidden");
    els.flipArea.classList.add("hidden");
    setSpeakUnlocked(true);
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
    els.feedbackBanner.classList.remove("hidden", "ok", "almost", "wrong");

    if (result === "ok") {
      lastWrongInput = false;
      els.feedbackBanner.textContent = UI.statusCorrect || "Rätt!";
      els.feedbackBanner.classList.add("ok");
      els.overrideRow.classList.add("hidden");
      speak(currentCard.answer);
    } else if (result === "almostAccent") {
      lastWrongInput = false;
      els.feedbackBanner.textContent = UI.almostAccentNote || "Nästan rätt! Det var bara accenttecknet som saknades.";
      els.feedbackBanner.classList.add("almost");
      els.overrideRow.classList.add("hidden");
      speak(currentCard.answer);
    } else if (result === "almostDistinct") {
      lastWrongInput = false;
      els.feedbackBanner.textContent = UI.almostDistinctNote || "Nästan rätt! Kontrollera specialtecken.";
      els.feedbackBanner.classList.add("almost");
      els.overrideRow.classList.add("hidden");
      speak(currentCard.answer);
    } else {
      lastWrongInput = true;
      els.feedbackBanner.textContent = `${UI.statusWrongPrefix || "Inte riktigt. Du skrev: "}«${raw}»`;
      els.feedbackBanner.classList.add("wrong");
      els.overrideRow.classList.remove("hidden");
    }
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

  function encodeSync(obj) {
    const json = JSON.stringify(obj);
    const bytes = new TextEncoder().encode(json);
    let binary = "";
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }

  function decodeSync(str) {
    const binary = atob(str.trim());
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    return JSON.parse(json);
  }

  function resetResetButton() {
    if (resetConfirmTimer) {
      clearTimeout(resetConfirmTimer);
      resetConfirmTimer = null;
    }
    els.btnResetData.dataset.armed = "0";
    els.btnResetData.textContent = "Nollställ";
    els.btnResetData.classList.remove("btn-danger-confirm");
  }

  function initSelect(selectEl, items) {
    selectEl.innerHTML = "";
    items.forEach(item => {
      const opt = document.createElement("option");
      opt.value = item.id;
      opt.textContent = item.label;
      selectEl.appendChild(opt);
    });
  }

  function setSyncFeedback(msg, isError) {
    els.syncFeedback.textContent = msg;
    els.syncFeedback.classList.toggle("error", Boolean(isError));
  }

  function initUI() {
    document.title = `${CFG.title} (${CFG.langCode})`;
    els.badge.textContent = CFG.badge;
    els.title.textContent = CFG.title;
    els.subtitle.textContent = CFG.subtitle;
    els.statDueLabel.textContent = UI.dueLabel || "Att repetera nu";
    els.statTodayLabel.textContent = UI.todayLabel || "Idag";
    els.statStreakLabel.textContent = UI.streakLabel || "Streak";
    els.tabFlashcard.textContent = UI.flashcardMode || "Vändkort";
    els.tabType.textContent = UI.typeMode || "Skrivsvar";
    els.tabDrill.textContent = UI.drillMode || "Mini-verbdrill";
    els.btnHint.textContent = UI.btnHint || "Ledtråd";
    els.btnExample.textContent = UI.btnExample || "Exempel";
    els.btnRule.textContent = UI.btnRule || "Regel";
    els.btnSpeakExample.textContent = UI.btnSpeakExample || "🔊 Läs exempel";
    els.answerInput.placeholder = UI.inputPlaceholder || "";
    els.accentHint.textContent = UI.accentHint || "";
    els.accentBar.setAttribute("aria-label", UI.accentAriaLabel || "Specialtecken");
    els.btnShowAnswer.textContent = UI.btnShowAnswer || "Visa svar";
    els.btnCheck.textContent = UI.btnCheck || "Kontrollera";
    els.btnAcceptAnyway.textContent = UI.btnAcceptAnyway || "Räkna som rätt ändå";
    els.ratePrompt.textContent = UI.ratePrompt || "Hur lätt var det?";
    els.lblAgainTitle.textContent = UI.srsAgain || "Igen";
    els.lblAgainSub.textContent = UI.srsAgainSub || "snart";
    els.lblHardTitle.textContent = UI.srsHard || "Svårt";
    els.lblGoodTitle.textContent = UI.srsGood || "Bra";
    els.lblEasyTitle.textContent = UI.srsEasy || "Lätt";

    els.footerNote.textContent = `${UI.footerText || ""} `;
    const strongLang = document.createElement("strong");
    strongLang.textContent = `${CFG.langLabel || CFG.langCode} (${CFG.langCode})`;
    els.footerNote.appendChild(strongLang);

    initSelect(els.filterCat, CFG.categories || []);
    initSelect(els.filterLevel, CFG.levels || []);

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

    const canFullscreen = Boolean(
      document.fullscreenEnabled ||
      document.webkitFullscreenEnabled ||
      document.documentElement.requestFullscreen ||
      document.documentElement.webkitRequestFullscreen
    );
    if (!canFullscreen) {
      els.btnFullscreen.classList.add("hidden");
    }

    document.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach(x => {
          x.classList.remove("active");
          x.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        mode = btn.dataset.mode;
        els.filterCat.disabled = mode === "drill";
        pickNextCard();
      });
    });

    els.filterCat.addEventListener("change", () => {
      filterCat = els.filterCat.value;
      pickNextCard();
    });

    els.filterLevel.addEventListener("change", () => {
      filterLevel = els.filterLevel.value;
      pickNextCard();
    });

    els.btnSpeak.addEventListener("click", () => {
      if (currentCard && answerRevealed) speak(currentCard.answer);
    });

    els.btnSpeakExample.addEventListener("click", () => {
      if (currentCard && currentCard.example) {
        speak(extractTargetExample(currentCard.example));
      }
    });

    const togglePanel = (btn, panel) => {
      const isHidden = panel.classList.toggle("hidden");
      btn.classList.toggle("open", !isHidden);
      btn.setAttribute("aria-expanded", String(!isHidden));
    };
    els.btnHint.addEventListener("click", () => togglePanel(els.btnHint, els.panelHint));
    els.btnExample.addEventListener("click", () => togglePanel(els.btnExample, els.panelExample));
    els.btnRule.addEventListener("click", () => togglePanel(els.btnRule, els.panelRule));

    els.btnShowAnswer.addEventListener("click", revealAnswer);

    els.btnCheck.addEventListener("click", checkTypedAnswer);
    els.answerInput.addEventListener("keydown", e => {
      if (e.key === "Enter" && !answerRevealed) checkTypedAnswer();
    });

    els.btnAcceptAnyway.addEventListener("click", () => {
      if (lastWrongInput && currentCard) {
        els.feedbackBanner.classList.remove("wrong", "almost");
        els.feedbackBanner.classList.add("ok");
        els.feedbackBanner.textContent = UI.statusAccepted || "Räknat som rätt!";
        els.overrideRow.classList.add("hidden");
        lastWrongInput = false;
        speak(currentCard.answer);
      }
    });

    document.querySelectorAll(".srs-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        if (!currentCard) return;
        applySrs(currentCard.id, Number(btn.dataset.quality));
      });
    });

    els.btnFullscreen.addEventListener("click", () => {
      const docEl = document.documentElement;
      const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
      if (!fsEl) {
        if (docEl.requestFullscreen) docEl.requestFullscreen().catch(() => {});
        else if (docEl.webkitRequestFullscreen) docEl.webkitRequestFullscreen();
      } else {
        if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      }
    });

    const closeModal = () => {
      els.syncModal.classList.add("hidden");
      resetResetButton();
    };

    els.btnSync.addEventListener("click", () => {
      setSyncFeedback("", false);
      els.syncCode.value = "";
      resetResetButton();
      els.syncModal.classList.remove("hidden");
    });
    els.btnCloseSync.addEventListener("click", closeModal);
    els.syncModal.addEventListener("click", e => {
      if (e.target === els.syncModal) closeModal();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && !els.syncModal.classList.contains("hidden")) {
        closeModal();
      }
    });

    els.btnExport.addEventListener("click", async () => {
      const code = encodeSync(progress);
      els.syncCode.value = code;
      try {
        await navigator.clipboard.writeText(code);
        setSyncFeedback(UI.exportCopied || "Kod skapad och kopierad!", false);
      } catch (_) {
        els.syncCode.focus();
        els.syncCode.select();
        els.syncCode.setSelectionRange(0, code.length);
        try {
          const ok = document.execCommand("copy");
          setSyncFeedback(
            ok ? (UI.exportCopied || "Kod skapad och kopierad!") : (UI.exportManual || "Kod skapad – markera och kopiera."),
            false
          );
        } catch (__) {
          setSyncFeedback(UI.exportManual || "Kod skapad – markera och kopiera.", false);
        }
      }
    });

    els.btnImport.addEventListener("click", () => {
      try {
        const imported = decodeSync(els.syncCode.value);
        if (!imported || typeof imported !== "object" || Array.isArray(imported) || !imported.srs || typeof imported.srs !== "object" || Array.isArray(imported.srs)) {
          throw new Error("bad format");
        }
        progress = sanitizeProgress(imported);
        saveProgress();
        updateStats();
        pickNextCard();
        setSyncFeedback(UI.importOk || "Framsteg importerade!", false);
      } catch (_) {
        setSyncFeedback(UI.importError || "Ogiltig kod – kontrollera att hela strängen följde med.", true);
      }
    });

    els.btnResetData.addEventListener("click", () => {
      if (els.btnResetData.dataset.armed !== "1") {
        els.btnResetData.dataset.armed = "1";
        els.btnResetData.textContent = UI.resetConfirm || "Tryck igen för att nollställa";
        els.btnResetData.classList.add("btn-danger-confirm");
        resetConfirmTimer = setTimeout(resetResetButton, 4000);
        return;
      }
      resetResetButton();
      progress = defaultProgress();
      recentIds = [];
      saveProgress();
      updateStats();
      pickNextCard();
      setSyncFeedback(UI.resetDone || "Framstegen har nollställts.", false);
    });

    updateStats();
    pickNextCard();
  }

  initUI();
})();

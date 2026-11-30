(function () {
  'use strict';

  const DATA = window.QUIZ_DATA;
  const STORAGE_KEYS = {
    RECORD: 'craftquiz_best_score_v2',
    LEADERBOARD: 'craftquiz_leaderboard_v2',
    PREFS: 'craftquiz_prefs_v2',
    ROSTER: 'craftquiz_roster_v2',
    TEACHERS: 'craftquiz_teachers_v2',
    ADMIN_CFG: 'craftquiz_admin_cfg_v2',
    CHECKPOINTS: 'craftquiz_checkpoints_v2'
  };

  const LETTERS = ['A', 'B', 'C', 'D'];

  const state = {
    view: 'home',
    category: 'All',
    quizMode: 'full',
    selectedStudent: '',
    isLoggedIn: false,
    roster: [],
    teachers: [],
    filteredRoster: [],
    highlightedOptionIdx: -1,
    deck: [],
    currentIndex: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    hintsUsedCount: 0,
    currentHintRevealed: false,
    answeredCurrent: false,
    currentQuestionWrongTries: 0,
    currentQuestionTriedIndices: new Set(),
    answers: [],
    timerId: null,
    secondsLeft: 30,
    adminUnlocked: false,
    activeTeacherId: 'aan',
    adminPasswordSession: '',
    cloudEnabled: false,
    cloudAttempts: [],
    cloudStudentAttempts: [],
    cloudLeaderboard: [],
    checkpoints: {},
    adminConfig: {
      secondsPerQuestion: 30,
      allowHints: true,
      shuffleQuestions: false
    },
    prefs: {
      highContrast: false,
      largeText: false,
      sound: true
    }
  };

  const el = {
    navButtons: document.querySelectorAll('[data-view]'),
    views: {
      home: document.getElementById('view-home'),
      quiz: document.getElementById('view-quiz'),
      glossary: document.getElementById('view-glossary'),
      leaderboard: document.getElementById('view-leaderboard'),
      results: document.getElementById('view-results'),
      admin: document.getElementById('view-admin')
    },
    brandHomeBtn: document.getElementById('brandHomeBtn'),

    studentCombobox: document.getElementById('studentCombobox'),
    studentSearchInput: document.getElementById('studentSearchInput'),
    toggleDropdownBtn: document.getElementById('toggleDropdownBtn'),
    studentDropdownMenu: document.getElementById('studentDropdownMenu'),
    selectedStudentPill: document.getElementById('selectedStudentPill'),
    selectedStudentNameLabel: document.getElementById('selectedStudentNameLabel'),
    navStudentSessionChip: document.getElementById('navStudentSessionChip'),
    navStudentNameLabel: document.getElementById('navStudentNameLabel'),
    navLogoutBtn: document.getElementById('navLogoutBtn'),
    studentCheckpointCard: document.getElementById('studentCheckpointCard'),
    homeCheckpointTitle: document.getElementById('homeCheckpointTitle'),
    homeCheckpointDesc: document.getElementById('homeCheckpointDesc'),
    homeResumeCheckpointBtn: document.getElementById('homeResumeCheckpointBtn'),
    homeRetryWrongBtn: document.getElementById('homeRetryWrongBtn'),
    setupErrorMsg: document.getElementById('setupErrorMsg'),
    startQuizBtn: document.getElementById('startQuizBtn'),

    activeStudentBadge: document.getElementById('activeStudentBadge'),
    activeTimerConfigBadge: document.getElementById('activeTimerConfigBadge'),
    liveScorePill: document.getElementById('liveScorePill'),
    liveStreakPill: document.getElementById('liveStreakPill'),
    liveRecordPill: document.getElementById('liveRecordPill'),
    topicPillsContainer: document.getElementById('topicPillsContainer'),
    restartQuizBtn: document.getElementById('restartQuizBtn'),

    questionCounter: document.getElementById('questionCounter'),
    timerPill: document.getElementById('timerPill'),
    timerValue: document.getElementById('timerValue'),
    difficultyBadge: document.getElementById('difficultyBadge'),
    categoryBadge: document.getElementById('categoryBadge'),
    progressFill: document.getElementById('progressFill'),
    questionTypeTag: document.getElementById('questionTypeTag'),
    questionText: document.getElementById('questionText'),
    questionVisualArea: document.getElementById('questionVisualArea'),

    hintRow: document.getElementById('hintRow'),
    revealHintBtn: document.getElementById('revealHintBtn'),
    hintBtnLabel: document.getElementById('hintBtnLabel'),
    hintBox: document.getElementById('hintBox'),
    hintText: document.getElementById('hintText'),

    optionsGrid: document.getElementById('optionsGrid'),
    feedbackPanel: document.getElementById('feedbackPanel'),
    explanationBox: document.getElementById('explanationBox'),
    feedbackStatus: document.getElementById('feedbackStatus'),
    xpToast: document.getElementById('xpToast'),
    explanationText: document.getElementById('explanationText'),
    nextQuestionBtn: document.getElementById('nextQuestionBtn'),
    questionDots: document.getElementById('questionDots'),

    glossaryGrid: document.getElementById('glossaryGrid'),

    rankBadge: document.getElementById('rankBadge'),
    resultsSubtitle: document.getElementById('resultsSubtitle'),
    resScore: document.getElementById('resScore'),
    resAccuracy: document.getElementById('resAccuracy'),
    resCorrectCount: document.getElementById('resCorrectCount'),
    resBestStreak: document.getElementById('resBestStreak'),
    resHintsUsed: document.getElementById('resHintsUsed'),
    resultsCheckpointBanner: document.getElementById('resultsCheckpointBanner'),
    resultsCheckpointText: document.getElementById('resultsCheckpointText'),
    retryWrongBtn: document.getElementById('retryWrongBtn'),
    playAgainBtn: document.getElementById('playAgainBtn'),
    goLeaderboardBtn: document.getElementById('goLeaderboardBtn'),
    changeStudentBtn: document.getElementById('changeStudentBtn'),
    goGlossaryBtn: document.getElementById('goGlossaryBtn'),
    categoryBreakdown: document.getElementById('categoryBreakdown'),
    myHistoryTitle: document.getElementById('myHistoryTitle'),
    myHistoryList: document.getElementById('myHistoryList'),
    transparentLeaderboardList: document.getElementById('transparentLeaderboardList'),
    reviewList: document.getElementById('reviewList'),

    adminLockCard: document.getElementById('adminLockCard'),
    adminDashboard: document.getElementById('adminDashboard'),
    adminTeacherSelect: document.getElementById('adminTeacherSelect'),
    adminPinInput: document.getElementById('adminPinInput'),
    unlockAdminBtn: document.getElementById('unlockAdminBtn'),
    adminPinError: document.getElementById('adminPinError'),
    adminSignedInBadge: document.getElementById('adminSignedInBadge'),
    adminSyncStatusBadge: document.getElementById('adminSyncStatusBadge'),
    pinOwnerLabel: document.getElementById('pinOwnerLabel'),
    teacherAccountsPills: document.getElementById('teacherAccountsPills'),
    lockAdminBtn: document.getElementById('lockAdminBtn'),
    exportCsvBtn: document.getElementById('exportCsvBtn'),
    rosterCountLabel: document.getElementById('rosterCountLabel'),
    resetRosterBtn: document.getElementById('resetRosterBtn'),
    newStudentNameInput: document.getElementById('newStudentNameInput'),
    addStudentBtn: document.getElementById('addStudentBtn'),
    adminRosterList: document.getElementById('adminRosterList'),
    adminTimerSelect: document.getElementById('adminTimerSelect'),
    adminAllowHintsBtn: document.getElementById('adminAllowHintsBtn'),
    adminShuffleBtn: document.getElementById('adminShuffleBtn'),
    newAdminPinInput: document.getElementById('newAdminPinInput'),
    saveAdminPinBtn: document.getElementById('saveAdminPinBtn'),
    pinSavedMsg: document.getElementById('pinSavedMsg'),
    adminClearScoresBtn: document.getElementById('adminClearScoresBtn'),
    adminScoresTbody: document.getElementById('adminScoresTbody'),

    openA11yBtn: document.getElementById('openA11yBtn'),
    closeA11yBtn: document.getElementById('closeA11yBtn'),
    a11yModal: document.getElementById('a11yModal'),
    toggleContrastBtn: document.getElementById('toggleContrastBtn'),
    toggleLargeTextBtn: document.getElementById('toggleLargeTextBtn'),
    toggleSoundBtn: document.getElementById('toggleSoundBtn')
  };

  // Lightweight Web Audio SFX
  let audioCtx = null;
  function playTone(type) {
    if (!state.prefs.sound) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;
      const playNote = (freq, offset, dur, wave = 'sine', vol = 0.08) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, now + offset);
        gain.gain.setValueAtTime(vol, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + dur);
      };

      if (type === 'correct') {
        playNote(523.25, 0, 0.12, 'triangle', 0.09);
        playNote(659.25, 0.09, 0.16, 'triangle', 0.09);
      } else if (type === 'wrong') {
        playNote(240, 0, 0.16, 'sawtooth', 0.05);
        playNote(185, 0.12, 0.22, 'sawtooth', 0.05);
      } else if (type === 'hint') {
        playNote(587.33, 0, 0.12, 'sine', 0.06);
      } else if (type === 'finish') {
        playNote(523.25, 0, 0.12, 'triangle', 0.08);
        playNote(659.25, 0.1, 0.12, 'triangle', 0.08);
        playNote(783.99, 0.2, 0.25, 'triangle', 0.09);
      }
    } catch (_) {}
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Persistence helpers
  function loadStateFromStorage() {
    try {
      const savedPrefs = JSON.parse(localStorage.getItem(STORAGE_KEYS.PREFS));
      if (savedPrefs) state.prefs = Object.assign(state.prefs, savedPrefs);
    } catch (_) {}

    try {
      const savedRoster = JSON.parse(localStorage.getItem(STORAGE_KEYS.ROSTER));
      state.roster = Array.isArray(savedRoster) && savedRoster.length > 0
        ? savedRoster
        : DATA.defaultStudents.slice();
    } catch (_) {
      state.roster = DATA.defaultStudents.slice();
    }

    try {
      const savedTeachers = JSON.parse(localStorage.getItem(STORAGE_KEYS.TEACHERS));
      state.teachers = Array.isArray(savedTeachers) && savedTeachers.length > 0
        ? savedTeachers
        : DATA.defaultTeachers.map((t) => ({ ...t }));
    } catch (_) {
      state.teachers = DATA.defaultTeachers.map((t) => ({ ...t }));
    }

    try {
      const savedAdmin = JSON.parse(localStorage.getItem(STORAGE_KEYS.ADMIN_CFG));
      if (savedAdmin) state.adminConfig = Object.assign(state.adminConfig, savedAdmin);
    } catch (_) {}

    try {
      const savedCheckpoints = JSON.parse(localStorage.getItem(STORAGE_KEYS.CHECKPOINTS));
      if (savedCheckpoints && typeof savedCheckpoints === 'object') {
        state.checkpoints = savedCheckpoints;
      }
    } catch (_) {}

    applyPrefs();
  }

  function createEmptyCheckpoint() {
    return {
      missedIds: [],
      masteredIds: [],
      xpByQuestion: {},
      bestStreak: 0,
      inProgress: null,
      updatedAt: 0
    };
  }

  function normalizeCheckpoint(raw) {
    const base = createEmptyCheckpoint();
    if (!raw || typeof raw !== 'object') return base;
    return {
      missedIds: Array.isArray(raw.missedIds) ? raw.missedIds.slice() : [],
      masteredIds: Array.isArray(raw.masteredIds) ? raw.masteredIds.slice() : [],
      xpByQuestion: raw.xpByQuestion && typeof raw.xpByQuestion === 'object' ? { ...raw.xpByQuestion } : {},
      bestStreak: Number(raw.bestStreak) || 0,
      inProgress: raw.inProgress && typeof raw.inProgress === 'object' ? raw.inProgress : null,
      updatedAt: Number(raw.updatedAt) || 0
    };
  }

  function getStudentCheckpoint(name) {
    if (!name) return createEmptyCheckpoint();
    return normalizeCheckpoint(state.checkpoints[name]);
  }

  function saveCheckpointsMap() {
    try { localStorage.setItem(STORAGE_KEYS.CHECKPOINTS, JSON.stringify(state.checkpoints)); } catch (_) {}
  }

  async function saveStudentCheckpoint(name, cp, syncToCloud = true) {
    if (!name) return;
    const normalized = normalizeCheckpoint(cp);
    normalized.updatedAt = Date.now();
    state.checkpoints[name] = normalized;
    saveCheckpointsMap();
    if (syncToCloud && state.cloudEnabled) {
      await apiRequest('POST', {
        action: 'saveCheckpoint',
        studentName: name,
        checkpoint: normalized
      });
    }
  }

  function savePrefs() {
    try { localStorage.setItem(STORAGE_KEYS.PREFS, JSON.stringify(state.prefs)); } catch (_) {}
  }

  function saveRoster() {
    try { localStorage.setItem(STORAGE_KEYS.ROSTER, JSON.stringify(state.roster)); } catch (_) {}
  }

  function saveTeachers() {
    try { localStorage.setItem(STORAGE_KEYS.TEACHERS, JSON.stringify(state.teachers)); } catch (_) {}
  }

  function saveAdminConfig() {
    try { localStorage.setItem(STORAGE_KEYS.ADMIN_CFG, JSON.stringify(state.adminConfig)); } catch (_) {}
  }

  function applyPrefs() {
    document.documentElement.classList.toggle('high-contrast', !!state.prefs.highContrast);
    document.documentElement.classList.toggle('large-text', !!state.prefs.largeText);
    el.toggleContrastBtn.setAttribute('aria-checked', String(!!state.prefs.highContrast));
    el.toggleLargeTextBtn.setAttribute('aria-checked', String(!!state.prefs.largeText));
    el.toggleSoundBtn.setAttribute('aria-checked', String(!!state.prefs.sound));
  }

  function getLeaderboard() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.LEADERBOARD)) || []; } catch (_) { return []; }
  }

  function getAttemptsForStudent(name) {
    if (!name) return [];
    if (state.cloudEnabled) {
      return state.cloudStudentAttempts.filter((a) => a.name === name);
    }
    return getLeaderboard().filter((a) => a.name === name);
  }

  function getRecord() {
    if (state.selectedStudent) {
      const mine = getAttemptsForStudent(state.selectedStudent);
      return mine.reduce((max, item) => Math.max(max, Number(item.score) || 0), 0);
    }
    try { return Number(localStorage.getItem(STORAGE_KEYS.RECORD)) || 0; } catch (_) { return 0; }
  }

  function updateRecordIfHigher(score) {
    const current = getRecord();
    if (!state.selectedStudent && score > current) {
      try { localStorage.setItem(STORAGE_KEYS.RECORD, String(score)); } catch (_) {}
    }
    el.liveRecordPill.textContent = `Best: ${Math.max(current, score)} XP`;
  }

  function saveToLeaderboard(entry) {
    const list = getLeaderboard();
    list.unshift(entry);
    try { localStorage.setItem(STORAGE_KEYS.LEADERBOARD, JSON.stringify(list)); } catch (_) {}
    if (state.cloudEnabled) {
      state.cloudStudentAttempts.unshift(entry);
      state.cloudLeaderboard.unshift(entry);
    }
  }

  async function apiRequest(method, bodyObj, queryStr = '') {
    try {
      const opts = { method, headers: { 'Content-Type': 'application/json' } };
      if (bodyObj) opts.body = JSON.stringify(bodyObj);
      const res = await fetch(`/api/quiz-data${queryStr}`, opts);
      if (!res.ok) return { ok: false, status: res.status };
      const data = await res.json();
      return { ok: true, ...data };
    } catch (_) {
      return { ok: false };
    }
  }

  async function syncPublicStateFromCloud(studentName = '') {
    const qs = studentName ? `?student=${encodeURIComponent(studentName)}` : '';
    const res = await apiRequest('GET', null, qs);
    if (!res.ok || !res.cloudEnabled) {
      state.cloudEnabled = false;
      return;
    }

    state.cloudEnabled = true;
    if (Array.isArray(res.roster) && res.roster.length > 0) {
      state.roster = res.roster;
    }
    if (Array.isArray(res.teachers) && res.teachers.length > 0) {
      state.teachers = res.teachers.map((t) => ({ id: t.id, name: t.name, pin: '' }));
    }
    if (res.adminConfig) {
      state.adminConfig = Object.assign(state.adminConfig, res.adminConfig);
    }
    if (studentName && Array.isArray(res.studentAttempts)) {
      state.cloudStudentAttempts = res.studentAttempts;
    }
    if (studentName && res.studentCheckpoint) {
      state.checkpoints[studentName] = normalizeCheckpoint(res.studentCheckpoint);
      saveCheckpointsMap();
    }
    if (Array.isArray(res.leaderboard)) {
      state.cloudLeaderboard = res.leaderboard;
    }

    renderStudentDropdown(el.studentSearchInput.value === state.selectedStudent ? '' : el.studentSearchInput.value);
    renderHomeCheckpointCard();
    updateStatsHeader();
    if (state.view === 'results') renderResultsView();
    if (state.view === 'leaderboard') renderLeaderboardView();
  }

  // Searchable Student & Teacher Combobox Dropdown
  function renderStudentDropdown(filterText = '') {
    const query = filterText.trim().toLowerCase();
    const matchedStudents = state.roster.filter((name) => name.toLowerCase().includes(query));
    const matchedTeachers = state.teachers
      .map((t) => t.name)
      .filter((name) => name.toLowerCase().includes(query));

    state.filteredRoster = [...matchedStudents, ...matchedTeachers];
    state.highlightedOptionIdx = state.filteredRoster.length > 0 ? 0 : -1;

    el.studentDropdownMenu.innerHTML = '';
    if (state.filteredRoster.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'combobox-empty';
      empty.textContent = 'No account found matching "' + filterText + '"';
      el.studentDropdownMenu.appendChild(empty);
      return;
    }

    let flatIdx = 0;
    const appendGroup = (title, names, isTeacher) => {
      if (names.length === 0) return;
      const groupHead = document.createElement('div');
      groupHead.className = 'combobox-group-label';
      groupHead.textContent = title;
      el.studentDropdownMenu.appendChild(groupHead);

      names.forEach((name) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.role = 'option';
        btn.className = 'combobox-option' + (name === state.selectedStudent ? ' active-opt' : '');
        btn.dataset.idx = String(flatIdx++);

        const labelSpan = document.createElement('span');
        labelSpan.textContent = name;
        btn.appendChild(labelSpan);

        const rightWrap = document.createElement('span');
        rightWrap.style.display = 'inline-flex';
        rightWrap.style.alignItems = 'center';
        rightWrap.style.gap = '0.35rem';

        if (isTeacher) {
          const badge = document.createElement('span');
          badge.className = 'teacher-tag';
          badge.textContent = 'Teacher';
          rightWrap.appendChild(badge);
        }
        if (name === state.selectedStudent) {
          const mark = document.createElement('span');
          mark.textContent = '✓';
          rightWrap.appendChild(mark);
        }
        if (rightWrap.childNodes.length > 0) btn.appendChild(rightWrap);

        btn.addEventListener('mousedown', (e) => {
          e.preventDefault();
          selectStudent(name);
        });
        el.studentDropdownMenu.appendChild(btn);
      });
    };

    appendGroup('Students', matchedStudents, false);
    appendGroup('Teachers (Preview / Demo)', matchedTeachers, true);
  }

  function openDropdown() {
    if (state.isLoggedIn) return;
    renderStudentDropdown(el.studentSearchInput.value === state.selectedStudent ? '' : el.studentSearchInput.value);
    el.studentDropdownMenu.classList.add('open');
    el.studentSearchInput.setAttribute('aria-expanded', 'true');
  }

  function closeDropdown() {
    el.studentDropdownMenu.classList.remove('open');
    el.studentSearchInput.setAttribute('aria-expanded', 'false');
  }

  function clearActiveQuizSession() {
    stopTimer();
    state.deck = [];
    state.currentIndex = 0;
    state.score = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.hintsUsedCount = 0;
    state.answers = [];
    state.answeredCurrent = false;
    state.currentQuestionWrongTries = 0;
    state.currentQuestionTriedIndices = new Set();
    state.currentHintRevealed = false;
  }

  function renderHomeCheckpointCard() {
    if (!state.selectedStudent) {
      el.studentCheckpointCard.style.display = 'none';
      return;
    }
    const cp = getStudentCheckpoint(state.selectedStudent);
    const hasPaused = Boolean(
      cp.inProgress &&
      Array.isArray(cp.inProgress.deckIds) &&
      cp.inProgress.resumeIndex < cp.inProgress.deckIds.length
    );
    const wrongCount = cp.missedIds.length;
    const totalBank = DATA.questions.length;
    const masteredCount = cp.masteredIds.length;

    if (!hasPaused && wrongCount === 0 && masteredCount < totalBank) {
      el.studentCheckpointCard.style.display = 'none';
      return;
    }

    el.studentCheckpointCard.style.display = 'flex';
    el.studentCheckpointCard.classList.toggle('is-cleared', !hasPaused && wrongCount === 0 && masteredCount >= totalBank);

    el.homeResumeCheckpointBtn.style.display = hasPaused ? 'inline-flex' : 'none';
    el.homeRetryWrongBtn.style.display = wrongCount > 0 ? 'inline-flex' : 'none';

    if (hasPaused) {
      const nextQ = cp.inProgress.resumeIndex + 1;
      const totalDeck = cp.inProgress.deckIds.length;
      const modeText = cp.inProgress.mode === 'wrong' ? 'Wrong-Questions Re-Quiz' : `${cp.inProgress.category || 'All'} Quiz`;
      el.homeCheckpointTitle.textContent = `Checkpoint Saved: Question ${nextQ} of ${totalDeck}`;
      el.homeCheckpointDesc.textContent = wrongCount > 0
        ? `${modeText} paused • ${wrongCount} missed question(s) queued to retry`
        : `${modeText} paused • Pick up right where you left off!`;
      el.homeResumeCheckpointBtn.textContent = `Continue from Q${nextQ}`;
      if (wrongCount > 0) {
        el.homeRetryWrongBtn.textContent = `Re-Quiz Wrong (${wrongCount})`;
      }
    } else if (wrongCount > 0) {
      el.homeCheckpointTitle.textContent = `Checkpoint: ${wrongCount} Wrong Question${wrongCount === 1 ? '' : 's'} Saved`;
      el.homeCheckpointDesc.textContent = `${masteredCount}/${totalBank} mastered on first try — re-quiz only what you missed!`;
      el.homeRetryWrongBtn.textContent = `Re-Quiz Wrong Questions (${wrongCount} Qs)`;
    } else {
      el.homeCheckpointTitle.textContent = `Checkpoint Cleared (${masteredCount}/${totalBank}) 🎉`;
      el.homeCheckpointDesc.textContent = 'Every question solved on the first try! Click Start Quiz anytime to practice again.';
    }
  }

  function renderSelectedStudentSession() {
    const hasStudent = Boolean(state.selectedStudent);
    const activeLogin = hasStudent && state.isLoggedIn;
    el.selectedStudentPill.style.display = hasStudent ? 'inline-flex' : 'none';
    el.navStudentSessionChip.style.display = activeLogin ? 'inline-flex' : 'none';
    el.studentSearchInput.disabled = activeLogin;
    el.toggleDropdownBtn.disabled = activeLogin;
    if (hasStudent) {
      el.selectedStudentNameLabel.textContent = state.selectedStudent;
      el.navStudentNameLabel.textContent = state.selectedStudent;
      el.activeStudentBadge.textContent = `Student: ${state.selectedStudent}`;
    } else {
      el.selectedStudentNameLabel.textContent = '';
      el.navStudentNameLabel.textContent = '';
      el.activeStudentBadge.textContent = 'Student: Not selected';
    }
  }

  function logoutStudent(focusDropdown = true) {
    clearActiveQuizSession();
    state.isLoggedIn = false;
    state.selectedStudent = '';
    state.cloudStudentAttempts = [];
    el.studentSearchInput.value = '';
    renderSelectedStudentSession();
    renderHomeCheckpointCard();
    renderStudentDropdown('');
    updateStatsHeader();
    if (state.view === 'results') renderResultsView();
    if (state.view === 'leaderboard') renderLeaderboardView();
    switchView('home');
    if (focusDropdown) {
      el.studentSearchInput.focus();
      openDropdown();
    }
  }

  function selectStudent(name) {
    if (state.selectedStudent && state.selectedStudent !== name) {
      clearActiveQuizSession();
    }
    state.selectedStudent = name;
    el.studentSearchInput.value = name;
    renderSelectedStudentSession();
    el.setupErrorMsg.classList.remove('visible');
    closeDropdown();
    renderHomeCheckpointCard();
    updateStatsHeader();
    if (state.cloudEnabled) {
      syncPublicStateFromCloud(name);
    }
  }

  function updateActiveOptionHighlight() {
    const opts = el.studentDropdownMenu.querySelectorAll('.combobox-option');
    opts.forEach((opt, i) => {
      opt.classList.toggle('active-opt', i === state.highlightedOptionIdx);
      if (i === state.highlightedOptionIdx) {
        opt.scrollIntoView({ block: 'nearest' });
      }
    });
  }

  // View Switching
  function switchView(viewName) {
    if (viewName !== 'quiz') {
      stopTimer();
    } else if (!state.answeredCurrent && state.deck.length > 0 && state.currentIndex < state.deck.length) {
      startTimer(true);
    }

    state.view = viewName;
    Object.keys(el.views).forEach((key) => {
      el.views[key].classList.toggle('active', key === viewName);
    });

    el.navButtons.forEach((btn) => {
      btn.classList.toggle('pill-active', btn.dataset.view === viewName);
    });

    if (viewName === 'results') renderResultsView();
    if (viewName === 'leaderboard') {
      renderLeaderboardView();
      if (state.cloudEnabled) syncPublicStateFromCloud(state.selectedStudent || '');
    }
    if (viewName === 'admin') renderAdminView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Quiz Session Setup (Always starts from Question 1!)
  function prepareQuestionEntry(rawQ) {
    const tagged = rawQ.options.map((text, idx) => ({
      text,
      isTrue: idx === rawQ.correctIndex
    }));
    const ordered = state.adminConfig.shuffleQuestions ? shuffleArray(tagged) : tagged;
    return {
      ...rawQ,
      displayOptions: ordered.map((item) => item.text),
      displayCorrectIndex: ordered.findIndex((item) => item.isTrue)
    };
  }

  function getAnsweredEntries() {
    return state.answers.filter(Boolean);
  }

  function getNextUnansweredIndex(fromIdx) {
    for (let i = fromIdx + 1; i < state.deck.length; i++) {
      if (!state.answers[i]) return i;
    }
    for (let i = 0; i < fromIdx; i++) {
      if (!state.answers[i]) return i;
    }
    return -1;
  }

  function serializeInProgressCheckpoint(resumeIdx) {
    const serializedAnswers = [];
    state.answers.forEach((a, idx) => {
      if (!a || !a.question) return;
      serializedAnswers.push({
        index: idx,
        questionId: a.question.id,
        chosenIndex: a.chosenIndex,
        isCorrect: a.isCorrect,
        triesCount: a.triesCount,
        usedHint: a.usedHint,
        earnedXp: a.earnedXp
      });
    });

    return {
      mode: state.quizMode,
      category: state.category,
      deckIds: state.deck.map((item) => item.id),
      resumeIndex: resumeIdx,
      score: state.score,
      streak: state.streak,
      bestStreak: state.bestStreak,
      hintsUsedCount: state.hintsUsedCount,
      answers: serializedAnswers,
      updatedAt: Date.now()
    };
  }

  function startQuizFromBeginning(categoryOverride) {
    if (!state.selectedStudent) {
      switchView('home');
      el.setupErrorMsg.classList.add('visible');
      el.studentSearchInput.focus();
      openDropdown();
      return;
    }

    if (typeof categoryOverride === 'string') {
      state.category = categoryOverride;
    }

    const source = state.category === 'All'
      ? DATA.questions
      : DATA.questions.filter((q) => q.category === state.category);

    const ordered = state.adminConfig.shuffleQuestions ? shuffleArray(source) : source.slice();
    state.isLoggedIn = true;
    state.quizMode = 'full';
    state.deck = ordered.map(prepareQuestionEntry);
    state.currentIndex = 0;
    state.score = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.hintsUsedCount = 0;
    state.answers = new Array(state.deck.length).fill(null);
    state.answeredCurrent = false;
    state.currentQuestionWrongTries = 0;
    state.currentQuestionTriedIndices = new Set();
    state.currentHintRevealed = false;

    const cp = state.category === 'All'
      ? createEmptyCheckpoint()
      : getStudentCheckpoint(state.selectedStudent);
    cp.inProgress = serializeInProgressCheckpoint(0);
    saveStudentCheckpoint(state.selectedStudent, cp, false);
    renderSelectedStudentSession();
    renderHomeCheckpointCard();

    el.activeStudentBadge.textContent = `Student: ${state.selectedStudent}`;
    el.activeTimerConfigBadge.textContent = `Quiz Mode • ${state.adminConfig.secondsPerQuestion}s/question`;
    updateStatsHeader();
    renderTopicPills();
    switchView('quiz');
    renderCurrentQuestion();
  }

  function startWrongQuestionsQuiz() {
    if (!state.selectedStudent) {
      switchView('home');
      el.setupErrorMsg.classList.add('visible');
      el.studentSearchInput.focus();
      openDropdown();
      return;
    }

    const cp = getStudentCheckpoint(state.selectedStudent);
    if (!cp.missedIds || cp.missedIds.length === 0) {
      startQuizFromBeginning('All');
      return;
    }

    const missedSet = new Set(cp.missedIds);
    const source = DATA.questions.filter((q) => missedSet.has(q.id));
    if (source.length === 0) {
      startQuizFromBeginning('All');
      return;
    }

    const ordered = state.adminConfig.shuffleQuestions ? shuffleArray(source) : source.slice();
    state.isLoggedIn = true;
    state.quizMode = 'wrong';
    state.category = 'Wrong Questions';
    state.deck = ordered.map(prepareQuestionEntry);
    state.currentIndex = 0;
    state.score = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.hintsUsedCount = 0;
    state.answers = new Array(state.deck.length).fill(null);
    state.answeredCurrent = false;
    state.currentQuestionWrongTries = 0;
    state.currentQuestionTriedIndices = new Set();
    state.currentHintRevealed = false;

    cp.inProgress = serializeInProgressCheckpoint(0);
    saveStudentCheckpoint(state.selectedStudent, cp, false);
    renderSelectedStudentSession();
    renderHomeCheckpointCard();

    el.activeStudentBadge.textContent = `Student: ${state.selectedStudent}`;
    el.activeTimerConfigBadge.textContent = `Checkpoint Re-Quiz (${state.deck.length} Wrong Qs) • ${state.adminConfig.secondsPerQuestion}s/question`;
    updateStatsHeader();
    renderTopicPills();
    switchView('quiz');
    renderCurrentQuestion();
  }

  function resumeQuizFromCheckpoint() {
    if (!state.selectedStudent) return;
    const cp = getStudentCheckpoint(state.selectedStudent);
    const prog = cp.inProgress;
    if (!prog || !Array.isArray(prog.deckIds) || prog.deckIds.length === 0) {
      startQuizFromBeginning('All');
      return;
    }

    const qMap = new Map(DATA.questions.map((q) => [q.id, q]));
    const restoredDeck = prog.deckIds.map((id) => qMap.get(id)).filter(Boolean);
    if (restoredDeck.length === 0) {
      startQuizFromBeginning('All');
      return;
    }

    state.isLoggedIn = true;
    state.quizMode = prog.mode === 'wrong' ? 'wrong' : 'full';
    state.category = prog.category || 'All';
    state.deck = restoredDeck.map(prepareQuestionEntry);
    state.score = Number(prog.score) || 0;
    state.streak = Number(prog.streak) || 0;
    state.bestStreak = Number(prog.bestStreak) || 0;
    state.hintsUsedCount = Number(prog.hintsUsedCount) || 0;
    renderSelectedStudentSession();

    state.answers = new Array(state.deck.length).fill(null);
    if (Array.isArray(prog.answers)) {
      prog.answers.forEach((a, fallbackIdx) => {
        if (!a) return;
        const slotIdx = typeof a.index === 'number'
          ? a.index
          : state.deck.findIndex((dq) => dq.id === a.questionId);
        const targetIdx = slotIdx >= 0 && slotIdx < state.deck.length ? slotIdx : fallbackIdx;
        const qObj = state.deck[targetIdx] || prepareQuestionEntry(qMap.get(a.questionId));
        if (!qObj || targetIdx < 0 || targetIdx >= state.deck.length) return;
        state.answers[targetIdx] = {
          question: qObj,
          chosenIndex: a.chosenIndex,
          isCorrect: !!a.isCorrect,
          solved: true,
          triesCount: a.triesCount || 1,
          usedHint: !!a.usedHint,
          earnedXp: Number(a.earnedXp) || 0
        };
      });
    }

    const firstOpen = getNextUnansweredIndex(-1);
    state.currentIndex = firstOpen >= 0
      ? Math.min(Math.max(0, Number(prog.resumeIndex) || firstOpen), state.deck.length - 1)
      : state.deck.length;

    state.answeredCurrent = false;
    state.currentQuestionWrongTries = 0;
    state.currentQuestionTriedIndices = new Set();
    state.currentHintRevealed = false;

    el.activeStudentBadge.textContent = `Student: ${state.selectedStudent}`;
    el.activeTimerConfigBadge.textContent = state.quizMode === 'wrong'
      ? `Checkpoint Re-Quiz (${state.deck.length} Wrong Qs) • ${state.adminConfig.secondsPerQuestion}s/question`
      : `Quiz Mode • ${state.adminConfig.secondsPerQuestion}s/question`;
    updateStatsHeader();
    renderTopicPills();

    if (getAnsweredEntries().length >= state.deck.length || state.currentIndex >= state.deck.length) {
      finishQuiz();
      return;
    }

    switchView('quiz');
    renderCurrentQuestion();
  }

  function updateStatsHeader() {
    el.liveScorePill.textContent = `Score: ${state.score} XP`;
    el.liveStreakPill.textContent = `Streak: ${state.streak}x`;
    el.liveRecordPill.textContent = `Best: ${Math.max(getRecord(), state.score)} XP`;
  }

  function renderTopicPills() {
    el.topicPillsContainer.innerHTML = '';
    DATA.categories.forEach((cat) => {
      const count = cat === 'All'
        ? DATA.questions.length
        : DATA.questions.filter((q) => q.category === cat).length;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'topic-pill' + (state.category === cat ? ' pill-active' : '');
      btn.textContent = `${cat} (${count})`;
      btn.addEventListener('click', () => {
        startQuizFromBeginning(cat);
      });
      el.topicPillsContainer.appendChild(btn);
    });
  }

  // Countdown Timer (Quizizz-style, no Study Mode)
  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function startTimer(resume = false) {
    stopTimer();
    el.timerPill.style.display = 'inline-flex';
    if (!resume) {
      state.secondsLeft = state.adminConfig.secondsPerQuestion || 30;
    }
    updateTimerDisplay();

    state.timerId = setInterval(() => {
      state.secondsLeft -= 1;
      updateTimerDisplay();
      if (state.secondsLeft <= 0) {
        stopTimer();
        // Speed bonus ends, but student still keeps their 1 allowed attempt on this question!
        if (!state.answeredCurrent) {
          el.explanationBox.className = 'explanation-box is-wrong';
          el.feedbackStatus.textContent = "Time's up for speed bonus — pick your answer!";
          el.xpToast.textContent = '1 attempt left';
          el.explanationText.textContent = state.adminConfig.allowHints && !state.currentHintRevealed
            ? 'No rush! You have 1 answer per question—use Show Hint above if you need a clue.'
            : 'Take your time! You have 1 answer for this question.';
          el.nextQuestionBtn.style.display = 'none';
          el.feedbackPanel.classList.add('visible');
        }
      }
    }, 1000);
  }

  function updateTimerDisplay() {
    el.timerValue.textContent = `${Math.max(0, state.secondsLeft)}s`;
    el.timerPill.classList.toggle('warning', state.secondsLeft <= 8);
  }

  // Render MakeCode Visual Block Stack
  function renderMakeCodeBlocks(blocks) {
    const stack = document.createElement('div');
    stack.className = 'mc-block-stack';

    blocks.forEach((blk) => {
      const blockEl = document.createElement('div');
      blockEl.className = `mc-block mc-${blk.color || 'agent'}`;
      if (blk.indent && blk.indent > 0) {
        blockEl.style.marginLeft = `${blk.indent * 18}px`;
      }

      blk.parts.forEach((part) => {
        if (part.startsWith('[') && part.endsWith(']')) {
          const slot = document.createElement('span');
          slot.className = 'mc-slot';
          slot.textContent = part.slice(1, -1);
          blockEl.appendChild(slot);
        } else {
          const txt = document.createElement('span');
          txt.textContent = part;
          blockEl.appendChild(txt);
        }
      });

      stack.appendChild(blockEl);
    });

    return stack;
  }

  function getNextButtonLabel() {
    if (getAnsweredEntries().length >= state.deck.length) {
      return 'View Final Results →';
    }
    if (state.currentIndex === state.deck.length - 1) {
      const nextOpen = getNextUnansweredIndex(state.currentIndex);
      if (nextOpen >= 0) return `Go to Question ${nextOpen + 1} →`;
    }
    return 'Next Question →';
  }

  function jumpToQuestion(targetIndex) {
    if (targetIndex < 0 || targetIndex >= state.deck.length) return;
    stopTimer();
    state.currentIndex = targetIndex;
    renderCurrentQuestion();
  }

  function renderCurrentQuestion() {
    const q = state.deck[state.currentIndex];
    if (!q) return;

    const existingAns = state.answers[state.currentIndex];
    state.answeredCurrent = Boolean(existingAns);
    state.currentQuestionWrongTries = 0;
    state.currentQuestionTriedIndices = new Set();
    state.currentHintRevealed = existingAns ? !!existingAns.usedHint : false;

    el.questionCounter.textContent = state.quizMode === 'wrong'
      ? `Wrong Q ${state.currentIndex + 1} of ${state.deck.length} (Original #${q.id})`
      : `Question ${state.currentIndex + 1} of ${state.deck.length}`;
    el.categoryBadge.textContent = q.category;
    el.questionTypeTag.textContent = q.typeLabel;
    el.questionText.textContent = q.question;

    el.difficultyBadge.textContent = q.difficulty;
    el.difficultyBadge.className = 'diff-badge ' + (
      q.difficulty === 'Easy' ? 'diff-dasar' : 'diff-menengah'
    );

    const pct = ((state.currentIndex + 1) / state.deck.length) * 100;
    el.progressFill.style.width = `${pct}%`;

    // Visual Block Code Area
    el.questionVisualArea.innerHTML = '';
    if (Array.isArray(q.blocks) && q.blocks.length > 0) {
      el.questionVisualArea.appendChild(renderMakeCodeBlocks(q.blocks));
    }

    // Hint UI (respects Admin setting; stays locked if already answered)
    el.hintBox.classList.toggle('visible', Boolean(existingAns && existingAns.usedHint));
    el.hintText.textContent = q.hint;
    if (state.adminConfig.allowHints) {
      el.hintRow.style.display = 'flex';
      el.revealHintBtn.disabled = Boolean(existingAns);
      el.hintBtnLabel.textContent = existingAns && existingAns.usedHint ? 'Hint Shown' : 'Show Hint (H)';
    } else {
      el.hintRow.style.display = 'none';
    }

    // Answer Options (2x2) — 1 answer allowed per question
    el.optionsGrid.innerHTML = '';
    q.displayOptions.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.dataset.index = String(idx);

      if (existingAns) {
        btn.disabled = true;
        if (idx === existingAns.chosenIndex) {
          btn.classList.add(existingAns.isCorrect ? 'correct' : 'wrong');
        } else {
          btn.classList.add('dimmed');
        }
      }

      const letter = document.createElement('span');
      letter.className = 'option-letter';
      letter.textContent = LETTERS[idx];

      const label = document.createElement('span');
      label.className = 'option-label';
      label.textContent = optText;

      btn.appendChild(letter);
      btn.appendChild(label);
      btn.addEventListener('click', () => handleAnswer(idx));
      el.optionsGrid.appendChild(btn);
    });

    el.nextQuestionBtn.textContent = getNextButtonLabel();

    if (existingAns) {
      stopTimer();
      el.timerPill.style.display = 'none';
      el.feedbackPanel.classList.add('visible');
      el.nextQuestionBtn.style.display = 'inline-flex';
      if (existingAns.isCorrect) {
        el.explanationBox.className = 'explanation-box is-correct';
        el.feedbackStatus.textContent = 'Great Job! Already Answered Correctly!';
        el.xpToast.textContent = `+${existingAns.earnedXp || 0} XP`;
        el.explanationText.textContent = q.explanation;
      } else {
        el.explanationBox.className = 'explanation-box is-wrong';
        el.feedbackStatus.textContent = 'Incorrect (Locked — 1 Answer per Question)';
        el.xpToast.textContent = '+0 XP';
        el.explanationText.textContent = 'Saved to your Re-Quiz checkpoint so you can practice this question again later!';
      }
    } else {
      el.feedbackPanel.classList.remove('visible');
      startTimer(false);
    }

    renderQuestionDots();
  }

  function revealHint() {
    if (!state.adminConfig.allowHints || state.currentHintRevealed || state.answeredCurrent) return;
    state.currentHintRevealed = true;
    state.hintsUsedCount += 1;
    el.hintBox.classList.add('visible');
    el.revealHintBtn.disabled = true;
    el.hintBtnLabel.textContent = 'Hint Shown';
    playTone('hint');
  }

  function handleAnswer(chosenIndex) {
    if (state.answeredCurrent || state.answers[state.currentIndex] || chosenIndex < 0) return;

    const q = state.deck[state.currentIndex];
    const isCorrect = chosenIndex === q.displayCorrectIndex;
    const optionBtns = el.optionsGrid.querySelectorAll('.option-btn');

    // Only ONE answer allowed per question number! Lock all 4 buttons immediately.
    state.answeredCurrent = true;
    stopTimer();

    let earnedXp = 0;
    if (isCorrect) {
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      const speedBonus = Math.max(0, state.secondsLeft * 2);
      const streakMult = state.streak >= 5 ? 2 : state.streak >= 3 ? 1.5 : 1;
      earnedXp = Math.round((100 + speedBonus) * streakMult);
      state.score += earnedXp;
      updateRecordIfHigher(state.score);
      playTone('correct');
    } else {
      state.streak = 0;
      playTone('wrong');
    }

    state.answers[state.currentIndex] = {
      question: q,
      chosenIndex,
      isCorrect,
      solved: isCorrect,
      triesCount: 1,
      usedHint: state.currentHintRevealed,
      earnedXp
    };

    if (state.selectedStudent) {
      const cp = getStudentCheckpoint(state.selectedStudent);
      const missedSet = new Set(cp.missedIds);
      const masteredSet = new Set(cp.masteredIds);

      if (isCorrect) {
        missedSet.delete(q.id);
        masteredSet.add(q.id);
        cp.xpByQuestion[q.id] = Math.max(Number(cp.xpByQuestion[q.id]) || 0, earnedXp);
      } else {
        missedSet.add(q.id);
        masteredSet.delete(q.id);
        cp.xpByQuestion[q.id] = Number(cp.xpByQuestion[q.id]) || 0;
      }

      cp.missedIds = DATA.questions.map((item) => item.id).filter((id) => missedSet.has(id));
      cp.masteredIds = DATA.questions.map((item) => item.id).filter((id) => masteredSet.has(id));
      cp.bestStreak = Math.max(cp.bestStreak || 0, state.bestStreak);
      const nextIdx = getNextUnansweredIndex(state.currentIndex);
      cp.inProgress = serializeInProgressCheckpoint(nextIdx >= 0 ? nextIdx : state.deck.length);
      saveStudentCheckpoint(state.selectedStudent, cp, true);
      renderHomeCheckpointCard();
    }

    updateStatsHeader();

    // Never reveal the correct option if the student got it wrong!
    optionBtns.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === chosenIndex) {
        btn.classList.add(isCorrect ? 'correct' : 'wrong');
      } else {
        btn.classList.add('dimmed');
      }
    });
    if (el.revealHintBtn) el.revealHintBtn.disabled = true;

    if (isCorrect) {
      el.explanationBox.className = 'explanation-box is-correct';
      el.feedbackStatus.textContent = state.streak >= 3
        ? `Awesome! ${state.streak}x Streak!`
        : 'Great Job! Correct!';
      el.xpToast.textContent = `+${earnedXp} XP`;
      el.explanationText.textContent = q.explanation;
    } else {
      el.explanationBox.className = 'explanation-box is-wrong';
      el.feedbackStatus.textContent = 'Incorrect! Saved for Re-Quiz.';
      el.xpToast.textContent = '+0 XP';
      el.explanationText.textContent = 'Locked (1 answer per question). The right answer stays hidden—you can practice this question again via Re-Quiz Wrong Questions!';
    }

    el.nextQuestionBtn.textContent = getNextButtonLabel();
    el.nextQuestionBtn.style.display = 'inline-flex';
    el.feedbackPanel.classList.add('visible');
    renderQuestionDots();
  }

  function nextQuestion() {
    if (getAnsweredEntries().length >= state.deck.length) {
      finishQuiz();
      return;
    }
    if (state.currentIndex < state.deck.length - 1) {
      state.currentIndex += 1;
      renderCurrentQuestion();
      return;
    }
    const nextOpen = getNextUnansweredIndex(state.currentIndex);
    if (nextOpen >= 0) {
      state.currentIndex = nextOpen;
      renderCurrentQuestion();
    } else {
      finishQuiz();
    }
  }

  async function finishQuiz() {
    stopTimer();
    playTone('finish');
    const answered = getAnsweredEntries();
    const total = state.deck.length;
    const correctCount = answered.filter((a) => a.isCorrect).length;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    let entryScore = state.score;
    let entryCorrect = correctCount;
    let entryTotal = total;
    let entryAccuracy = accuracy;
    let entryCategory = state.category;

    if (state.selectedStudent) {
      const cp = getStudentCheckpoint(state.selectedStudent);
      cp.inProgress = null;
      await saveStudentCheckpoint(state.selectedStudent, cp, true);

      if (state.quizMode === 'wrong') {
        const totalBank = DATA.questions.length;
        const masteredCount = cp.masteredIds.length;
        const cumulativeXp = Object.values(cp.xpByQuestion).reduce((sum, val) => sum + (Number(val) || 0), 0);
        entryScore = Math.max(state.score, cumulativeXp);
        entryCorrect = masteredCount;
        entryTotal = totalBank;
        entryAccuracy = totalBank > 0 ? Math.round((masteredCount / totalBank) * 100) : accuracy;
        entryCategory = `Checkpoint Re-Quiz (${correctCount}/${total} cleared)`;
        state.score = entryScore;
      }
      renderHomeCheckpointCard();
    }

    const entry = {
      id: Date.now(),
      name: state.selectedStudent || 'Student',
      score: entryScore,
      correctCount: entryCorrect,
      total: entryTotal,
      accuracy: entryAccuracy,
      hintsUsed: state.hintsUsedCount,
      bestStreak: state.bestStreak,
      category: entryCategory,
      date: new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short' })
    };

    updateRecordIfHigher(entryScore);
    saveToLeaderboard(entry);
    if (state.cloudEnabled) {
      await apiRequest('POST', { action: 'submitScore', entry });
    }

    switchView('results');
  }

  function renderQuestionDots() {
    el.questionDots.innerHTML = '';
    state.deck.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'q-dot';
      dot.textContent = String(idx + 1);
      dot.title = `Jump to Question ${idx + 1}`;
      dot.setAttribute('aria-label', `Jump to Question ${idx + 1}`);
      const ans = state.answers[idx];
      if (ans) {
        dot.classList.add(ans.isCorrect ? 'dot-correct' : 'dot-wrong');
      }
      if (idx === state.currentIndex) {
        dot.classList.add('current');
      }
      dot.addEventListener('click', () => jumpToQuestion(idx));
      el.questionDots.appendChild(dot);
    });
  }

  function renderGlossary() {
    el.glossaryGrid.innerHTML = '';
    DATA.glossary.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'card glossary-card';

      const tag = document.createElement('span');
      tag.className = 'glossary-tag';
      tag.textContent = item.tag;

      const title = document.createElement('h3');
      title.textContent = item.title;

      const desc = document.createElement('p');
      desc.textContent = item.desc;

      const ex = document.createElement('div');
      ex.className = 'glossary-example';
      ex.textContent = item.example;

      card.append(tag, title, desc, ex);
      el.glossaryGrid.appendChild(card);
    });
  }

  function getRankTitle(accuracy) {
    if (accuracy >= 90) return 'Super MakeCode Champion';
    if (accuracy >= 75) return 'Awesome Agent Builder';
    if (accuracy >= 55) return 'Rising Code Explorer';
    return 'Junior Block Builder';
  }

  function renderResultsView() {
    const answered = getAnsweredEntries();
    const total = answered.length;
    const correctCount = answered.filter((a) => a.isCorrect).length;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    el.rankBadge.textContent = total > 0 ? getRankTitle(accuracy) : 'No Quiz Finished Yet';
    el.resultsSubtitle.textContent = total > 0
      ? `Student: ${state.selectedStudent} • Topic: ${state.category}`
      : 'Pick your name on Home and complete the quiz to view your score.';

    el.resScore.textContent = `${state.score} XP`;
    el.resAccuracy.textContent = `${accuracy}%`;
    el.resCorrectCount.textContent = `${correctCount}/${total}`;
    el.resBestStreak.textContent = `${state.bestStreak}x`;
    el.resHintsUsed.textContent = String(state.hintsUsedCount);

    // Per-Student Checkpoint Banner & Wrong-Only Re-Quiz CTA
    const cp = state.selectedStudent ? getStudentCheckpoint(state.selectedStudent) : null;
    const wrongCount = cp ? cp.missedIds.length : 0;
    const masteredCount = cp ? cp.masteredIds.length : 0;
    const totalBank = DATA.questions.length;

    if (cp && wrongCount > 0) {
      el.resultsCheckpointBanner.style.display = 'block';
      el.resultsCheckpointBanner.classList.remove('is-cleared');
      el.resultsCheckpointText.textContent = `Checkpoint saved for ${state.selectedStudent}: ${masteredCount}/${totalBank} cleared • ${wrongCount} wrong question${wrongCount === 1 ? '' : 's'} left to re-quiz.`;
      el.retryWrongBtn.style.display = 'inline-flex';
      el.retryWrongBtn.textContent = `Re-Quiz Wrong Questions (${wrongCount} Qs)`;
      el.playAgainBtn.className = 'btn-secondary';
    } else if (cp && wrongCount === 0 && (masteredCount >= totalBank || (state.quizMode === 'wrong' && total > 0))) {
      el.resultsCheckpointBanner.style.display = 'block';
      el.resultsCheckpointBanner.classList.add('is-cleared');
      el.resultsCheckpointText.textContent = masteredCount >= totalBank
        ? `🎉 Checkpoint Cleared! ${state.selectedStudent} answered all ${totalBank}/${totalBank} questions on the first try!`
        : `🎉 Wrong Questions Cleared! ${state.selectedStudent} mastered ${masteredCount}/${totalBank} questions so far.`;
      el.retryWrongBtn.style.display = 'none';
      el.playAgainBtn.className = 'btn-primary';
    } else {
      el.resultsCheckpointBanner.style.display = 'none';
      el.retryWrongBtn.style.display = 'none';
      el.playAgainBtn.className = 'btn-primary';
    }

    // Category Breakdown
    el.categoryBreakdown.innerHTML = '';
    const cats = DATA.categories.filter((c) => c !== 'All');
    if (total === 0) {
      el.categoryBreakdown.innerHTML = '<p style="font-size:0.86rem; color: var(--ink-muted); margin:0;">No answer data yet.</p>';
    } else {
      cats.forEach((cat) => {
        const items = answered.filter((a) => a.question.category === cat);
        if (items.length === 0) return;
        const ok = items.filter((a) => a.isCorrect).length;
        const pct = Math.round((ok / items.length) * 100);

        const row = document.createElement('div');
        row.className = 'cat-bar-row';
        row.innerHTML = `
          <div class="cat-bar-label">
            <span>${escapeHtml(cat)}</span>
            <span>${ok}/${items.length} (${pct}%)</span>
          </div>
          <div class="progress-track" style="margin-bottom:0; height:7px;">
            <div class="progress-fill" style="width:${pct}%; background-color:${pct >= 70 ? 'var(--status-emerald)' : 'var(--accent-amber)'};"></div>
          </div>
        `;
        el.categoryBreakdown.appendChild(row);
      });
    }

    // Private Per-Account Attempt History (Students only see their own attempts!)
    const mine = getAttemptsForStudent(state.selectedStudent);
    el.myHistoryTitle.textContent = state.selectedStudent
      ? `${state.selectedStudent}'s Attempt History`
      : 'Your Attempt History';
    el.myHistoryList.innerHTML = '';
    if (!state.selectedStudent) {
      el.myHistoryList.innerHTML = '<li class="lb-item" style="color: var(--ink-muted);">Select your name on Home to view your personal attempt history.</li>';
    } else if (mine.length === 0) {
      el.myHistoryList.innerHTML = '<li class="lb-item" style="color: var(--ink-muted);">No attempts recorded for your account yet.</li>';
    } else {
      mine.slice(0, 10).forEach((entry, idx) => {
        const li = document.createElement('li');
        li.className = 'lb-item';
        li.innerHTML = `
          <span><span class="lb-rank">Attempt #${mine.length - idx}</span><strong>${entry.correctCount ?? '-'}/${entry.total ?? '-'}</strong> <small style="color:var(--ink-muted)">(${entry.accuracy}% • ${escapeHtml(entry.date)})</small></span>
          <strong style="color:var(--accent-amber);">${entry.score} XP</strong>
        `;
        el.myHistoryList.appendChild(li);
      });
    }

    // Answer Review List (keep right answers hidden for wrong items so students practice via Re-Quiz!)
    el.reviewList.innerHTML = '';
    if (total === 0) {
      el.reviewList.innerHTML = '<div class="card review-item" style="color:var(--ink-muted); font-size:0.88rem;">No questions answered yet.</div>';
    } else {
      answered.forEach((ans, idx) => {
        const card = document.createElement('div');
        card.className = 'card review-item';
        const q = ans.question;
        const chosenOpt = `${LETTERS[ans.chosenIndex]}. ${q.displayOptions[ans.chosenIndex]}`;
        const rightOpt = `${LETTERS[q.displayCorrectIndex]}. ${q.displayOptions[q.displayCorrectIndex]}`;

        card.innerHTML = ans.isCorrect
          ? `
            <div class="review-item-head">
              <span>Question #${q.id} (${idx + 1}) • ${escapeHtml(q.category)}</span>
              <span style="color:var(--status-emerald);">
                ✓ Correct${ans.usedHint ? ' • Hint Used' : ''}
              </span>
            </div>
            <p style="margin:0 0 0.45rem; font-weight:700; font-size:0.93rem;">${escapeHtml(q.question)}</p>
            <p style="margin:0 0 0.25rem; font-size:0.83rem; color:var(--status-emerald);">
              Correct Answer: <strong>${escapeHtml(rightOpt)}</strong>
            </p>
            <p style="margin:0.4rem 0 0; font-size:0.82rem; color:var(--ink-secondary); background:var(--bg-cream); padding:0.55rem 0.75rem; border-radius:8px; border:1px solid var(--border-warm);">
              <strong>Explanation:</strong> ${escapeHtml(q.explanation)}
            </p>
          `
          : `
            <div class="review-item-head">
              <span>Question #${q.id} (${idx + 1}) • ${escapeHtml(q.category)}</span>
              <span style="color:var(--status-rose);">
                ✕ Incorrect • Saved to Re-Quiz${ans.usedHint ? ' • Hint Used' : ''}
              </span>
            </div>
            <p style="margin:0 0 0.45rem; font-weight:700; font-size:0.93rem;">${escapeHtml(q.question)}</p>
            <p style="margin:0 0 0.25rem; font-size:0.83rem; color:var(--status-rose);">
              Your Answer: <strong>${escapeHtml(chosenOpt)}</strong>
            </p>
            <p style="margin:0.4rem 0 0; font-size:0.82rem; color:var(--accent-amber); background:var(--accent-amber-soft); padding:0.55rem 0.75rem; border-radius:8px; border:1px solid var(--accent-amber-border);">
              Answer stays hidden! Click <strong>Re-Quiz Wrong Questions</strong> above to try this question again.
            </p>
          `;
        el.reviewList.appendChild(card);
      });
    }
  }

  // Transparent Class Leaderboard (All students can see; Top 5 bold & beautified, #6+ plain)
  function renderLeaderboardView() {
    const raw = state.cloudEnabled ? state.cloudLeaderboard : getLeaderboard();
    const bestByStudent = new Map();

    raw.forEach((entry) => {
      if (!entry || !entry.name) return;
      const prev = bestByStudent.get(entry.name);
      if (
        !prev ||
        entry.score > prev.score ||
        (entry.score === prev.score && entry.accuracy > prev.accuracy)
      ) {
        bestByStudent.set(entry.name, entry);
      }
    });

    const ranked = Array.from(bestByStudent.values()).sort(
      (a, b) => b.score - a.score || b.accuracy - a.accuracy
    );

    el.transparentLeaderboardList.innerHTML = '';
    if (ranked.length === 0) {
      el.transparentLeaderboardList.innerHTML =
        '<li class="lb-row-plain" style="justify-content:center; color:var(--ink-muted);">No scores recorded yet. Finish a quiz to appear on the leaderboard!</li>';
      return;
    }

    const medals = ['🥇 #1', '🥈 #2', '🥉 #3', '#4', '#5'];
    ranked.forEach((entry, idx) => {
      const li = document.createElement('li');
      const isMe = state.selectedStudent && entry.name === state.selectedStudent;

      if (idx < 5) {
        li.className = 'lb-row-top' + (idx === 0 ? ' lb-rank-1' : '');
        li.innerHTML = `
          <div style="display:flex; align-items:center; gap:0.75rem; min-width:0;">
            <span class="lb-top-badge">${medals[idx]}</span>
            <div style="min-width:0;">
              <div class="lb-top-name">${escapeHtml(entry.name)}${isMe ? ' (You)' : ''}</div>
              <div class="lb-top-meta">First-Try: ${entry.accuracy}% • ${escapeHtml(entry.date || '')}</div>
            </div>
          </div>
          <span class="lb-top-score">${entry.score} XP</span>
        `;
      } else {
        li.className = 'lb-row-plain';
        li.innerHTML = `
          <span><span class="lb-plain-rank">#${idx + 1}</span> ${escapeHtml(entry.name)}${isMe ? ' (You)' : ''} <small style="color:var(--ink-muted);">(${entry.accuracy}%)</small></span>
          <span class="lb-plain-score">${entry.score} XP</span>
        `;
      }

      el.transparentLeaderboardList.appendChild(li);
    });
  }

  // Admin Mode Logic
  function getActiveTeacher() {
    return state.teachers.find((t) => t.id === state.activeTeacherId) || state.teachers[0];
  }

  function renderTeacherSelect() {
    el.adminTeacherSelect.innerHTML = '';
    state.teachers.forEach((t) => {
      const opt = document.createElement('option');
      opt.value = t.id;
      opt.textContent = t.name;
      if (t.id === state.activeTeacherId) opt.selected = true;
      el.adminTeacherSelect.appendChild(opt);
    });
  }

  function renderAdminView() {
    renderTeacherSelect();
    el.adminLockCard.style.display = state.adminUnlocked ? 'none' : 'block';
    el.adminDashboard.style.display = state.adminUnlocked ? 'block' : 'none';
    if (!state.adminUnlocked) {
      el.adminPinError.classList.remove('visible');
      return;
    }

    const teacher = getActiveTeacher();
    if (teacher) {
      el.adminSignedInBadge.textContent = `Signed in: ${teacher.name}`;
      el.pinOwnerLabel.textContent = teacher.name;
    }

    if (state.cloudEnabled) {
      el.adminSyncStatusBadge.textContent = 'Storage: Cloud Sync (Vercel + Redis)';
      el.adminSyncStatusBadge.style.backgroundColor = 'var(--status-emerald-bg)';
      el.adminSyncStatusBadge.style.color = 'var(--status-emerald)';
      el.adminSyncStatusBadge.style.borderColor = 'var(--status-emerald-border)';
    } else {
      el.adminSyncStatusBadge.textContent = 'Storage: Local Browser';
      el.adminSyncStatusBadge.style.backgroundColor = 'var(--accent-amber-soft)';
      el.adminSyncStatusBadge.style.color = 'var(--accent-amber)';
      el.adminSyncStatusBadge.style.borderColor = 'rgba(180,83,9,0.25)';
    }

    el.teacherAccountsPills.innerHTML = '';
    state.teachers.forEach((t) => {
      const pill = document.createElement('span');
      pill.className = 'cat-badge';
      if (teacher && t.id === teacher.id) {
        pill.style.backgroundColor = 'var(--status-emerald-bg)';
        pill.style.color = 'var(--status-emerald)';
        pill.style.borderColor = 'var(--status-emerald-border)';
      }
      pill.textContent = t.name;
      el.teacherAccountsPills.appendChild(pill);
    });

    // Settings
    el.adminTimerSelect.value = String(state.adminConfig.secondsPerQuestion);
    el.adminAllowHintsBtn.setAttribute('aria-checked', String(!!state.adminConfig.allowHints));
    el.adminShuffleBtn.setAttribute('aria-checked', String(!!state.adminConfig.shuffleQuestions));

    // Roster list with completion badge
    const records = state.cloudEnabled ? state.cloudAttempts : getLeaderboard();
    const completedNames = new Set(records.map((r) => r.name));
    el.rosterCountLabel.textContent = String(state.roster.length);
    el.adminRosterList.innerHTML = '';

    state.roster.forEach((name, idx) => {
      const li = document.createElement('li');
      li.className = 'roster-admin-item';

      const left = document.createElement('span');
      const done = completedNames.has(name);
      const cp = getStudentCheckpoint(name);
      const hasPaused = Boolean(
        cp.inProgress &&
        Array.isArray(cp.inProgress.deckIds) &&
        cp.inProgress.resumeIndex < cp.inProgress.deckIds.length
      );
      let statusBadgeHtml = '';
      if (hasPaused) {
        statusBadgeHtml = `<span style="color:var(--accent-amber); font-size:0.74rem; font-weight:700;">(Checkpoint Q${cp.inProgress.resumeIndex + 1}/${cp.inProgress.deckIds.length})</span>`;
      } else if (cp.missedIds.length > 0) {
        statusBadgeHtml = `<span style="color:var(--accent-amber); font-size:0.74rem; font-weight:700;">(${cp.missedIds.length} wrong left)</span>`;
      } else if (done || cp.masteredIds.length >= DATA.questions.length) {
        statusBadgeHtml = '<span style="color:var(--status-emerald); font-size:0.74rem; font-weight:700;">(Done)</span>';
      } else {
        statusBadgeHtml = '<span style="color:var(--ink-muted); font-size:0.74rem;">(Pending)</span>';
      }
      left.innerHTML = `<strong>${idx + 1}.</strong> ${escapeHtml(name)} ${statusBadgeHtml}`;

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'danger-pill';
      delBtn.textContent = 'Remove';
      delBtn.addEventListener('click', async () => {
        state.roster.splice(idx, 1);
        if (state.selectedStudent === name) {
          state.isLoggedIn = false;
          state.selectedStudent = '';
          el.studentSearchInput.value = '';
          renderSelectedStudentSession();
          renderHomeCheckpointCard();
        }
        saveRoster();
        renderStudentDropdown('');
        if (state.cloudEnabled) {
          await sendAdminCloudAction('saveRoster', { roster: state.roster });
        }
        renderAdminView();
      });

      li.append(left, delBtn);
      el.adminRosterList.appendChild(li);
    });

    // Scores Table
    el.adminScoresTbody.innerHTML = '';
    if (records.length === 0) {
      el.adminScoresTbody.innerHTML = '<tr><td colspan="9" style="text-align:center; color:var(--ink-muted);">No student attempts recorded yet.</td></tr>';
    } else {
      records.forEach((rec, idx) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${idx + 1}</td>
          <td><strong>${escapeHtml(rec.name)}</strong></td>
          <td><strong style="color:var(--accent-amber);">${rec.score} XP</strong></td>
          <td>${rec.correctCount ?? '-'}/${rec.total ?? '-'}</td>
          <td>${rec.accuracy}%</td>
          <td>${rec.hintsUsed ?? 0}</td>
          <td>${rec.bestStreak ?? 0}x</td>
          <td>${escapeHtml(rec.date)}</td>
          <td></td>
        `;
        const delTd = tr.lastElementChild;
        const delRowBtn = document.createElement('button');
        delRowBtn.type = 'button';
        delRowBtn.className = 'danger-pill';
        delRowBtn.textContent = 'Delete';
        delRowBtn.addEventListener('click', async () => {
          if (state.cloudEnabled) {
            const res = await sendAdminCloudAction('deleteAttempt', { id: rec.id, index: idx });
            if (res.ok && Array.isArray(res.attempts)) state.cloudAttempts = res.attempts;
          } else {
            const all = getLeaderboard();
            all.splice(idx, 1);
            try { localStorage.setItem(STORAGE_KEYS.LEADERBOARD, JSON.stringify(all)); } catch (_) {}
          }
          renderAdminView();
        });
        delTd.appendChild(delRowBtn);
        el.adminScoresTbody.appendChild(tr);
      });
    }
  }

  function exportResultsCsv() {
    const records = state.cloudEnabled ? state.cloudAttempts : getLeaderboard();
    const header = ['No', 'Student Name', 'Score XP', 'Correct', 'Total', 'Accuracy %', 'Hints Used', 'Best Streak', 'Topic', 'Date'];
    const rows = records.map((r, i) => [
      i + 1,
      `"${String(r.name).replace(/"/g, '""')}"`,
      r.score,
      r.correctCount ?? '',
      r.total ?? '',
      r.accuracy,
      r.hintsUsed ?? 0,
      r.bestStreak ?? 0,
      `"${String(r.category || 'All').replace(/"/g, '""')}"`,
      `"${String(r.date).replace(/"/g, '""')}"`
    ]);

    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'craftquiz-minecraft-results.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // Event Listeners: Navigation
  el.navButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.view;
      if (target === 'quiz' && state.deck.length === 0) {
        const cp = state.selectedStudent ? getStudentCheckpoint(state.selectedStudent) : null;
        if (cp && cp.inProgress && Array.isArray(cp.inProgress.deckIds) && cp.inProgress.resumeIndex < cp.inProgress.deckIds.length) {
          resumeQuizFromCheckpoint();
        } else {
          startQuizFromBeginning('All');
        }
      } else {
        switchView(target);
      }
    });
  });

  el.brandHomeBtn.addEventListener('click', (e) => {
    e.preventDefault();
    switchView('home');
  });

  // Event Listeners: Student Searchable Dropdown
  el.studentSearchInput.addEventListener('focus', openDropdown);
  el.studentSearchInput.addEventListener('input', () => {
    if (el.studentSearchInput.value !== state.selectedStudent) {
      state.selectedStudent = '';
      renderSelectedStudentSession();
      el.studentCheckpointCard.style.display = 'none';
    }
    renderStudentDropdown(el.studentSearchInput.value);
    el.studentDropdownMenu.classList.add('open');
    el.studentSearchInput.setAttribute('aria-expanded', 'true');
  });

  el.studentSearchInput.addEventListener('keydown', (e) => {
    const isOpen = el.studentDropdownMenu.classList.contains('open');
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen) openDropdown();
      else if (state.filteredRoster.length > 0) {
        state.highlightedOptionIdx = (state.highlightedOptionIdx + 1) % state.filteredRoster.length;
        updateActiveOptionHighlight();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (isOpen && state.filteredRoster.length > 0) {
        state.highlightedOptionIdx = (state.highlightedOptionIdx - 1 + state.filteredRoster.length) % state.filteredRoster.length;
        updateActiveOptionHighlight();
      }
    } else if (e.key === 'Enter' && isOpen) {
      e.preventDefault();
      if (state.highlightedOptionIdx >= 0 && state.filteredRoster[state.highlightedOptionIdx]) {
        selectStudent(state.filteredRoster[state.highlightedOptionIdx]);
      }
    } else if (e.key === 'Escape') {
      closeDropdown();
    }
  });

  el.toggleDropdownBtn.addEventListener('click', () => {
    if (el.studentDropdownMenu.classList.contains('open')) closeDropdown();
    else {
      el.studentSearchInput.focus();
      openDropdown();
    }
  });

  document.addEventListener('click', (e) => {
    if (!el.studentCombobox.contains(e.target)) {
      closeDropdown();
    }
  });

  // Start, Resume Checkpoint & Wrong-Questions Re-Quiz
  el.startQuizBtn.addEventListener('click', () => startQuizFromBeginning('All'));
  el.homeResumeCheckpointBtn.addEventListener('click', resumeQuizFromCheckpoint);
  el.homeRetryWrongBtn.addEventListener('click', startWrongQuestionsQuiz);
  el.retryWrongBtn.addEventListener('click', startWrongQuestionsQuiz);
  el.restartQuizBtn.addEventListener('click', () => startQuizFromBeginning('All'));
  el.playAgainBtn.addEventListener('click', () => startQuizFromBeginning('All'));

  el.navLogoutBtn.addEventListener('click', (e) => { e.stopPropagation(); logoutStudent(true); });
  el.changeStudentBtn.addEventListener('click', (e) => { e.stopPropagation(); logoutStudent(true); });

  el.goGlossaryBtn.addEventListener('click', () => switchView('glossary'));
  el.goLeaderboardBtn.addEventListener('click', () => switchView('leaderboard'));
  el.revealHintBtn.addEventListener('click', revealHint);
  el.nextQuestionBtn.addEventListener('click', nextQuestion);

  // Admin Listeners
  async function sendAdminCloudAction(subAction, payload) {
    return apiRequest('POST', {
      action: 'adminAction',
      teacherId: state.activeTeacherId,
      password: state.adminPasswordSession,
      subAction,
      payload
    });
  }

  el.adminTeacherSelect.addEventListener('change', () => {
    state.activeTeacherId = el.adminTeacherSelect.value;
    el.adminPinError.classList.remove('visible');
  });

  async function tryUnlockAdmin() {
    state.activeTeacherId = el.adminTeacherSelect.value || state.activeTeacherId;
    const entered = el.adminPinInput.value.trim();

    if (state.cloudEnabled) {
      const res = await apiRequest('POST', {
        action: 'adminLogin',
        teacherId: state.activeTeacherId,
        password: entered
      });
      if (res.ok) {
        state.adminUnlocked = true;
        state.adminPasswordSession = entered;
        if (Array.isArray(res.attempts)) state.cloudAttempts = res.attempts;
        if (Array.isArray(res.roster)) state.roster = res.roster;
        if (res.adminConfig) state.adminConfig = Object.assign(state.adminConfig, res.adminConfig);
        if (res.checkpoints && typeof res.checkpoints === 'object') {
          state.checkpoints = Object.assign({}, state.checkpoints, res.checkpoints);
          saveCheckpointsMap();
        }
        el.adminPinInput.value = '';
        el.adminPinError.classList.remove('visible');
        renderAdminView();
      } else {
        el.adminPinError.classList.add('visible');
      }
      return;
    }

    const teacher = getActiveTeacher();
    if (teacher && entered === teacher.pin) {
      state.adminUnlocked = true;
      state.adminPasswordSession = entered;
      el.adminPinInput.value = '';
      el.adminPinError.classList.remove('visible');
      renderAdminView();
    } else {
      el.adminPinError.classList.add('visible');
    }
  }

  el.unlockAdminBtn.addEventListener('click', tryUnlockAdmin);
  el.adminPinInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') tryUnlockAdmin();
  });

  el.lockAdminBtn.addEventListener('click', () => {
    state.adminUnlocked = false;
    state.adminPasswordSession = '';
    renderAdminView();
  });

  el.addStudentBtn.addEventListener('click', async () => {
    const newName = el.newStudentNameInput.value.trim();
    if (!newName) return;
    if (!state.roster.includes(newName)) {
      state.roster.push(newName);
      saveRoster();
      renderStudentDropdown('');
      if (state.cloudEnabled) {
        await sendAdminCloudAction('saveRoster', { roster: state.roster });
      }
    }
    el.newStudentNameInput.value = '';
    renderAdminView();
  });

  el.resetRosterBtn.addEventListener('click', async () => {
    state.roster = DATA.defaultStudents.slice();
    saveRoster();
    renderStudentDropdown('');
    if (state.cloudEnabled) {
      await sendAdminCloudAction('saveRoster', { roster: state.roster });
    }
    renderAdminView();
  });

  el.adminTimerSelect.addEventListener('change', async () => {
    state.adminConfig.secondsPerQuestion = Number(el.adminTimerSelect.value) || 30;
    saveAdminConfig();
    if (state.cloudEnabled) {
      await sendAdminCloudAction('saveConfig', { adminConfig: state.adminConfig });
    }
  });

  el.adminAllowHintsBtn.addEventListener('click', async () => {
    state.adminConfig.allowHints = !state.adminConfig.allowHints;
    saveAdminConfig();
    if (state.cloudEnabled) {
      await sendAdminCloudAction('saveConfig', { adminConfig: state.adminConfig });
    }
    renderAdminView();
  });

  el.adminShuffleBtn.addEventListener('click', async () => {
    state.adminConfig.shuffleQuestions = !state.adminConfig.shuffleQuestions;
    saveAdminConfig();
    if (state.cloudEnabled) {
      await sendAdminCloudAction('saveConfig', { adminConfig: state.adminConfig });
    }
    renderAdminView();
  });

  el.saveAdminPinBtn.addEventListener('click', async () => {
    const newPin = el.newAdminPinInput.value.trim();
    if (newPin.length < 4) return;
    if (state.cloudEnabled) {
      const res = await sendAdminCloudAction('changePassword', { newPassword: newPin });
      if (res.ok) state.adminPasswordSession = newPin;
    } else {
      const teacher = getActiveTeacher();
      if (teacher) {
        teacher.pin = newPin;
        saveTeachers();
      }
    }
    el.newAdminPinInput.value = '';
    el.pinSavedMsg.style.display = 'block';
    setTimeout(() => { el.pinSavedMsg.style.display = 'none'; }, 2500);
  });

  el.adminClearScoresBtn.addEventListener('click', async () => {
    if (state.cloudEnabled) {
      const res = await sendAdminCloudAction('clearScores', {});
      if (res.ok) state.cloudAttempts = [];
    } else {
      try {
        localStorage.removeItem(STORAGE_KEYS.LEADERBOARD);
        localStorage.removeItem(STORAGE_KEYS.RECORD);
        localStorage.removeItem(STORAGE_KEYS.CHECKPOINTS);
      } catch (_) {}
    }
    state.checkpoints = {};
    state.cloudStudentAttempts = [];
    state.cloudLeaderboard = [];
    renderHomeCheckpointCard();
    updateStatsHeader();
    renderAdminView();
  });

  el.exportCsvBtn.addEventListener('click', exportResultsCsv);

  // Accessibility Modal
  el.openA11yBtn.addEventListener('click', () => el.a11yModal.classList.add('open'));
  el.closeA11yBtn.addEventListener('click', () => el.a11yModal.classList.remove('open'));
  el.a11yModal.addEventListener('click', (e) => {
    if (e.target === el.a11yModal) el.a11yModal.classList.remove('open');
  });

  el.toggleContrastBtn.addEventListener('click', () => {
    state.prefs.highContrast = !state.prefs.highContrast;
    applyPrefs();
    savePrefs();
  });

  el.toggleLargeTextBtn.addEventListener('click', () => {
    state.prefs.largeText = !state.prefs.largeText;
    applyPrefs();
    savePrefs();
  });

  el.toggleSoundBtn.addEventListener('click', () => {
    state.prefs.sound = !state.prefs.sound;
    applyPrefs();
    savePrefs();
  });

  // Keyboard shortcuts during Quiz
  document.addEventListener('keydown', (e) => {
    if (state.view !== 'quiz' || el.a11yModal.classList.contains('open')) return;
    const key = e.key.toLowerCase();
    if (!state.answeredCurrent) {
      if (key === '1' || key === 'a') handleAnswer(0, false);
      else if (key === '2' || key === 'b') handleAnswer(1, false);
      else if (key === '3' || key === 'c') handleAnswer(2, false);
      else if (key === '4' || key === 'd') handleAnswer(3, false);
      else if (key === 'h') revealHint();
    } else if (key === 'enter' || key === ' ') {
      e.preventDefault();
      nextQuestion();
    }
  });

  // Initialize
  loadStateFromStorage();
  renderStudentDropdown('');
  renderGlossary();
  renderTopicPills();
  updateStatsHeader();
  syncPublicStateFromCloud('');
})();

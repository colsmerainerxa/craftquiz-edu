(function () {
  'use strict';

  const DATA = window.QUIZ_DATA;
  const GLOBAL_KEYS = {
    PREFS: 'craftquiz_prefs_v2',
    SCHOOL: 'craftquiz_active_school_v1'
  };

  function getSchoolsList() {
    return Array.isArray(DATA.schools) && DATA.schools.length > 0
      ? DATA.schools
      : [{
          id: 'dyatmika',
          name: 'Dyatmika',
          defaultTeachers: DATA.defaultTeachers,
          defaultStudents: DATA.defaultStudents
        }];
  }

  function getSchoolConfigMeta(schoolId = state.schoolId) {
    const list = getSchoolsList();
    return list.find((s) => s.id === schoolId) || list[0];
  }

  function getStorageKeys(schoolId = state.schoolId) {
    if (schoolId === 'dyatmika') {
      return {
        RECORD: 'craftquiz_best_score_v2',
        LEADERBOARD: 'craftquiz_leaderboard_v2',
        ROSTER: 'craftquiz_roster_v2',
        TEACHERS: 'craftquiz_teachers_v2',
        ADMIN_CFG: 'craftquiz_admin_cfg_v3',
        CHECKPOINTS: 'craftquiz_checkpoints_v2',
        CLOUD_SYNC_MARKS: 'craftquiz_cloud_sync_marks_v1'
      };
    }
    const prefix = `craftquiz_${schoolId}_`;
    return {
      RECORD: `${prefix}best_score_v2`,
      LEADERBOARD: `${prefix}leaderboard_v2`,
      ROSTER: `${prefix}roster_v2`,
      TEACHERS: `${prefix}teachers_v2`,
      ADMIN_CFG: `${prefix}admin_cfg_v3`,
      CHECKPOINTS: `${prefix}checkpoints_v2`,
      CLOUD_SYNC_MARKS: `${prefix}cloud_sync_marks_v1`
    };
  }

  function getDefaultAdminConfig() {
    return {
      secondsPerQuestion: 30,
      allowHints: true,
      shuffleQuestions: true,
      leaderboardLocked: false,
      leaderboardLockedAt: '',
      leaderboardLockedBy: '',
      frozenLeaderboard: null
    };
  }

  const LETTERS = ['A', 'B', 'C', 'D'];

  const state = {
    schoolId: 'dyatmika',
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
    adminConfig: getDefaultAdminConfig(),
    prefs: {
      highContrast: false,
      largeText: false,
      sound: true,
      lang: 'en'
    }
  };

  const UI_TEXT = {
    en: {
      docTitle: 'CraftQuiz Edu — Minecraft Education Block Coding Quiz',
      brandSub: 'Minecraft Education • Block Coding',
      navHome: 'Home',
      navQuiz: 'Quiz (30 Qs)',
      navBlocks: 'Blocks Guide',
      navBoard: 'Leaderboard',
      navResults: 'Results',
      navAdmin: 'Admin',
      mobHome: 'Home',
      mobQuiz: 'Quiz',
      mobBlocks: 'Blocks',
      mobBoard: 'Board',
      mobResults: 'Results',
      mobAdmin: 'Admin',
      logoutBtn: 'Logout',
      logoutTitle: 'Logout current student',
      eyebrowCount: '30 Block-Coding Questions',
      eyebrowLevel: 'Elementary Level',
      heroTitle: 'Minecraft Education Block Coding Quiz',
      heroDesc: 'Practice MakeCode puzzle blocks, The Agent, coordinates, loops, and coding basics! Pick your name from the class dropdown below and test your skills with helpful hints.',
      studentDropdownLabel: 'Find & Select Your Name (Student Dropdown)',
      studentSearchPlaceholder: 'Search or click to pick your name...',
      startQuizBtn: 'Start Quiz',
      readyLabel: '✓ Ready:',
      continueCheckpoint: 'Continue Checkpoint',
      continueFromQ: 'Continue from Q{q}',
      reQuizWrong: 'Re-Quiz Wrong Questions',
      reQuizWrongShort: 'Re-Quiz Wrong ({count})',
      reQuizWrongFull: 'Re-Quiz Wrong Questions ({count} Qs)',
      setupErrorMsg: 'Please search and choose your name from the dropdown first!',
      showcaseTitle: 'MAKECODE PUZZLE BLOCKS',
      showcasePressC: '[PRESS C]',
      tagVisualBlocks: 'Visual Blocks',
      tagHelpfulHints: 'Helpful Hints',
      tagStreakXp: 'Streak XP',
      feat1Title: 'Kid-Friendly Block Code',
      feat1Desc: 'Every coding question uses colorful MakeCode puzzle blocks—easy to read and understand for elementary students.',
      feat2Title: 'Helpful Hints Built In',
      feat2Desc: 'Stuck on a tricky block? Click <strong>Show Hint</strong> for a friendly clue before picking your answer.',
      feat3Title: 'Checkpoint & Wrong-Only Re-Quiz',
      feat3Desc: 'Your progress saves automatically per account! Re-quiz only the questions you missed without restarting from Question 1.',
      restartFromQ1: '↻ Restart from Q1',
      keyboardTip: 'Shortcuts: keys 1–4 pick • H hint • Enter next',
      hintPrefix: 'Hint:',
      showHintBtn: 'Show Hint (H)',
      hintShownBtn: 'Hint Shown',
      nextQuestionBtn: 'Next Question →',
      viewFinalResults: 'View Final Results →',
      goToQuestion: 'Go to Question {q} →',
      glossaryHeading: 'MakeCode Blocks Guide',
      glossarySub: 'Quick and simple block-coding reference for elementary Minecraft Education students.',
      resultsHeading: 'Quiz Results',
      resultsSubtitleEmpty: 'Finish the 30-question quiz to see your score here.',
      resultsSubtitleNone: 'Pick your name on Home and complete the quiz to view your score.',
      resultsSubtitleSummary: 'Student: {student} ({school}) • Topic: {topic}',
      schoolLabel: 'Select School (Kategori Sekolah)',
      adminSchoolBadge: 'School: {school}',
      resetRosterCount: 'Reset Default ({count})',
      statTotalScore: 'Total Score',
      statCorrect: 'Correct',
      statBestStreak: 'Best Streak',
      statHintsUsed: 'Hints Used',
      retakeFullBtn: 'Retake Full Quiz (From Question 1)',
      viewLeaderboardBtn: 'View Leaderboard',
      logoutSwitchBtn: 'Logout / Switch Student',
      openGlossaryBtn: 'Open Blocks Guide',
      scoreByTopicHeading: 'Score by Topic',
      myHistoryHeading: 'Your Attempt History',
      myHistoryNamed: "{name}'s Attempt History",
      myHistoryPrivacy: 'Only your own scores are shown here. Class-wide scores are private in Teacher Admin Mode.',
      answerReviewHeading: 'Answer Review',
      answerReviewSub: 'Check your answers and read the explanations for all questions.',
      leaderboardHeading: 'Class Leaderboard',
      leaderboardSub: 'Transparent scores visible to everyone. Top 5 builders are highlighted—keep practicing to climb up!',
      adminLockHeading: 'Teacher Admin Mode',
      adminLockDesc: 'Choose your teacher account and enter the teacher password to manage the class roster, quiz rules, and scores.',
      adminPinPlaceholder: 'Enter password',
      unlockBtn: 'Unlock',
      adminPinError: 'Incorrect password for selected teacher.',
      adminDashTitle: 'Teacher Admin Dashboard',
      adminDashDesc: 'Manage student names, teacher accounts, quiz rules, and class score reports.',
      exportCsvBtn: 'Export Scores (CSV)',
      lockAdminBtn: 'Lock Admin',
      rosterHeading: 'Student Roster',
      resetRosterBtn: 'Reset Default 15',
      newStudentPlaceholder: 'Add new student full name...',
      addBtn: 'Add',
      rulesSecurityHeading: 'Quiz Rules & Security',
      secPerQTitle: 'Seconds Per Question',
      secPerQDesc: 'Adjust how much time students have per question.',
      allowHintsTitle: 'Allow Student Hints',
      allowHintsDesc: 'Show or hide the "Show Hint" button during the quiz.',
      shuffleOrderTitle: 'Shuffle Questions & Answers',
      shuffleOrderDesc: 'Randomize question and answer choice order each time a quiz starts.',
      changePwLabel: 'Change Password',
      newPwPlaceholder: 'New password (4+ chars)',
      savePwBtn: 'Save Password',
      pwUpdatedMsg: 'Password updated!',
      activeTeachersTitle: 'Active Teacher Accounts',
      studentRecordsHeading: 'Student Attempt Records',
      clearAllScoresBtn: 'Clear All Scores',
      colStudentName: 'Student Name',
      colScore: 'Score',
      colCorrect: 'Correct',
      colAccuracy: 'Accuracy',
      colHints: 'Hints',
      colStreak: 'Best Streak',
      colDate: 'Date',
      colAction: 'Action',
      siteFooter: 'CraftQuiz Edu • Minecraft Education Block Coding • Elementary Edition',
      a11yTitle: 'Accessibility & Preferences',
      contrastTitle: 'High Contrast Mode (Dark Obsidian)',
      contrastDesc: 'Dark background with high-visibility WCAG AAA gold accents.',
      largeTextTitle: 'Large Text Size',
      largeTextDesc: 'Enlarges typography for classroom projectors and easy reading.',
      soundTitle: 'Quiz Sound Effects',
      soundDesc: 'Soft audio cues for correct answers, mistakes, and streaks.',
      noAccountFound: 'No account found matching "{q}"',
      groupStudents: 'Students',
      groupTeachers: 'Teachers (Preview / Demo)',
      teacherTag: 'Teacher',
      studentNotSelected: 'Student: Not selected',
      studentPrefix: 'Student: {name}',
      quizModeTimer: 'Quiz Mode • {sec}s/question',
      reQuizModeTimer: 'Checkpoint Re-Quiz ({count} Wrong Qs) • {sec}s/question',
      wrongQuestionsCat: 'Wrong Questions',
      cpPausedTitle: 'Checkpoint Saved: Question {nextQ} of {total}',
      cpPausedDescWrong: '{mode} paused • {wrong} missed question(s) queued to retry',
      cpPausedDescClean: '{mode} paused • Pick up right where you left off!',
      cpWrongTitle: 'Checkpoint: {count} Wrong Question(s) Saved',
      cpWrongDesc: '{mastered}/{total} mastered on first try — re-quiz only what you missed!',
      cpClearedTitle: 'Checkpoint Cleared ({mastered}/{total}) 🎉',
      cpClearedDesc: 'Every question solved on the first try! Click Start Quiz anytime to practice again.',
      liveScore: 'Score: {score} XP',
      liveStreak: 'Streak: {streak}x',
      liveBest: 'Best: {best} XP',
      wrongQCounter: 'Wrong Q {idx} of {total} (Original #{id})',
      qCounter: 'Question {idx} of {total}',
      timeUpStatus: "Time's up for speed bonus — pick your answer!",
      timeUpBadge: '1 attempt left',
      timeUpHintBody: 'No rush! You have 1 answer per question—use Show Hint above if you need a clue.',
      timeUpNoHintBody: 'Take your time! You have 1 answer for this question.',
      lockedCorrectStatus: 'Great Job! Already Answered Correctly!',
      lockedWrongStatus: 'Incorrect (Locked — 1 Answer per Question)',
      lockedWrongBody: 'Saved to your Re-Quiz checkpoint so you can practice this question again later!',
      streakAwesome: 'Awesome! {streak}x Streak!',
      greatJobCorrect: 'Great Job! Correct!',
      incorrectSavedReQuiz: 'Incorrect! Saved for Re-Quiz.',
      lockedWrongAnswerHidden: 'Locked (1 answer per question). The right answer stays hidden—you can practice this question again via Re-Quiz Wrong Questions!',
      jumpToQ: 'Jump to Question {num}',
      rankNone: 'No Quiz Finished Yet',
      rankChamp: 'Super MakeCode Champion',
      rankAwesome: 'Awesome Agent Builder',
      rankExplorer: 'Rising Code Explorer',
      rankJunior: 'Junior Block Builder',
      resCpSaved: 'Checkpoint saved for {student}: {mastered}/{total} cleared • {wrong} wrong question(s) left to re-quiz.',
      resCpAllCleared: '🎉 Checkpoint Cleared! {student} answered all {total}/{total} questions on the first try!',
      resCpWrongCleared: '🎉 Wrong Questions Cleared! {student} mastered {mastered}/{total} questions so far.',
      noAnswerData: 'No answer data yet.',
      selectNameHistory: 'Select your name on Home to view your personal attempt history.',
      noAttemptsYet: 'No attempts recorded for your account yet.',
      attemptNum: 'Attempt #{num}',
      noQuestionsAnswered: 'No questions answered yet.',
      reviewQHead: 'Question #{id} ({num}) • {cat}',
      reviewCorrectBadge: '✓ Correct',
      reviewHintUsed: ' • Hint Used',
      reviewCorrectAns: 'Correct Answer:',
      reviewExplanation: 'Explanation:',
      reviewWrongBadge: '✕ Incorrect • Saved to Re-Quiz',
      reviewYourAns: 'Your Answer:',
      reviewHiddenNote: 'Answer stays hidden! Click <strong>Re-Quiz Wrong Questions</strong> above to try this question again.',
      lbEmpty: 'No scores recorded yet. Finish a quiz to appear on the leaderboard!',
      lbYouTag: ' (You)',
      lbFirstTry: 'First-Try: {acc}% • {date}',
      adminSignedIn: 'Signed in: {name}',
      adminStorageCloud: 'Storage: Cloud Sync (Vercel + Redis)',
      adminStorageLocal: 'Storage: Local Browser',
      adminCpTag: '(Checkpoint Q{next}/{total})',
      adminWrongLeft: '({count} wrong left)',
      adminDone: '(Done)',
      adminPending: '(Pending)',
      removeBtn: 'Remove',
      deleteBtn: 'Delete',
      adminNoRecords: 'No student attempts recorded yet.',
      quizLockedTitle: 'Quiz & Retry Locked by Teacher',
      quizLockedDesc: 'Final leaderboard scores have been saved by {teacher}{when}. Retrying or starting quizzes from home is now disabled.',
      viewFinalLeaderboardBtn: 'View Final Leaderboard',
      viewMyResultsBtn: 'View My Results',
      lockHomeMsg: '🔒 Locked by Teacher ({teacher}{when}) — Final leaderboard saved! Starting or retrying quizzes at home is closed.',
      lockResultsMsg: '🔒 Final leaderboard saved & locked by {teacher}{when} — Quiz retries are closed.',
      lockBoardBanner: '🔒 FINAL LEADERBOARD SAVED & LOCKED by {teacher}{when} — Scores are final.',
      lockBadgeLocked: 'Leaderboard: Locked (Final Saved)',
      lockBadgeOpen: 'Leaderboard: Open',
      btnLockLeaderboard: '🔒 Lock & Save Leaderboard',
      btnUnlockLeaderboard: '🔓 Unlock Leaderboard'
    },
    id: {
      docTitle: 'CraftQuiz Edu — Kuis Block Coding Minecraft Education',
      brandSub: 'Minecraft Education • Block Coding',
      navHome: 'Beranda',
      navQuiz: 'Kuis (30 Soal)',
      navBlocks: 'Panduan Blok',
      navBoard: 'Papan Skor',
      navResults: 'Hasil',
      navAdmin: 'Admin',
      mobHome: 'Beranda',
      mobQuiz: 'Kuis',
      mobBlocks: 'Blok',
      mobBoard: 'Skor',
      mobResults: 'Hasil',
      mobAdmin: 'Admin',
      logoutBtn: 'Keluar',
      logoutTitle: 'Keluar dari akun murid ini',
      eyebrowCount: '30 Soal Block Coding',
      eyebrowLevel: 'Tingkat SD',
      heroTitle: 'Kuis Block Coding Minecraft Education',
      heroDesc: 'Berlatih blok puzzle MakeCode, The Agent, koordinat, perulangan, dan dasar coding! Pilih namamu di daftar kelas di bawah dan uji kemampuanmu dengan petunjuk belajar.',
      studentDropdownLabel: 'Cari & Pilih Namamu (Daftar Murid)',
      studentSearchPlaceholder: 'Ketik atau klik untuk memilih namamu...',
      startQuizBtn: 'Mulai Kuis',
      readyLabel: '✓ Siap:',
      continueCheckpoint: 'Lanjutkan Checkpoint',
      continueFromQ: 'Lanjut dari No. {q}',
      reQuizWrong: 'Ulangi Soal yang Salah',
      reQuizWrongShort: 'Ulangi Salah ({count})',
      reQuizWrongFull: 'Ulangi Soal yang Salah ({count} Soal)',
      setupErrorMsg: 'Silakan cari dan pilih namamu dari daftar terlebih dahulu!',
      showcaseTitle: 'BLOK PUZZLE MAKECODE',
      showcasePressC: '[TEKAN C]',
      tagVisualBlocks: 'Blok Visual',
      tagHelpfulHints: 'Ada Petunjuk',
      tagStreakXp: 'XP Beruntun',
      feat1Title: 'Blok Kode Ramah Anak',
      feat1Desc: 'Setiap soal coding memakai blok puzzle MakeCode berwarna-warni—mudah dibaca dan dipahami murid SD.',
      feat2Title: 'Petunjuk Belajar Bawaan',
      feat2Desc: 'Bingung dengan suatu blok? Klik <strong>Lihat Petunjuk</strong> untuk bantuan sebelum memilih jawaban.',
      feat3Title: 'Checkpoint & Ulangi Soal Salah',
      feat3Desc: 'Progresmu tersimpan otomatis per akun! Ulangi hanya soal yang salah tanpa harus mengulang dari Nomor 1.',
      restartFromQ1: '↻ Ulang dari No. 1',
      keyboardTip: 'Pintasan: tombol 1–4 pilih • H petunjuk • Enter lanjut',
      hintPrefix: 'Petunjuk:',
      showHintBtn: 'Lihat Petunjuk (H)',
      hintShownBtn: 'Petunjuk Terbuka',
      nextQuestionBtn: 'Soal Berikutnya →',
      viewFinalResults: 'Lihat Hasil Akhir →',
      goToQuestion: 'Ke Soal Nomor {q} →',
      glossaryHeading: 'Panduan Blok MakeCode',
      glossarySub: 'Referensi cepat dan sederhana seputar block coding untuk murid SD Minecraft Education.',
      resultsHeading: 'Hasil Kuis',
      resultsSubtitleEmpty: 'Selesaikan kuis 30 soal untuk melihat skormu di sini.',
      resultsSubtitleNone: 'Pilih namamu di Beranda lalu selesaikan kuis untuk melihat skormu.',
      resultsSubtitleSummary: 'Murid: {student} ({school}) • Topik: {topic}',
      schoolLabel: 'Pilih Sekolah (School Category)',
      adminSchoolBadge: 'Sekolah: {school}',
      resetRosterCount: 'Reset Bawaan ({count})',
      statTotalScore: 'Total Skor',
      statCorrect: 'Benar',
      statBestStreak: 'Beruntun Terbaik',
      statHintsUsed: 'Petunjuk Dipakai',
      retakeFullBtn: 'Ulangi Kuis Penuh (Dari No. 1)',
      viewLeaderboardBtn: 'Lihat Papan Skor',
      logoutSwitchBtn: 'Keluar / Ganti Murid',
      openGlossaryBtn: 'Buka Panduan Blok',
      scoreByTopicHeading: 'Skor per Topik',
      myHistoryHeading: 'Riwayat Percobaanmu',
      myHistoryNamed: 'Riwayat Percobaan {name}',
      myHistoryPrivacy: 'Hanya skormu sendiri yang tampil di sini. Nilai seluruh kelas bersifat privat di Mode Admin Guru.',
      answerReviewHeading: 'Tinjauan Jawaban',
      answerReviewSub: 'Periksa jawabanmu dan baca penjelasan untuk semua soal.',
      leaderboardHeading: 'Papan Skor Kelas',
      leaderboardSub: 'Skor transparan untuk semua murid. 5 besar builder teratas disorot—terus berlatih untuk naik peringkat!',
      adminLockHeading: 'Mode Admin Guru',
      adminLockDesc: 'Pilih akun guru dan masukkan kata sandi guru untuk mengatur daftar murid, aturan kuis, dan nilai.',
      adminPinPlaceholder: 'Masukkan kata sandi',
      unlockBtn: 'Buka',
      adminPinError: 'Kata sandi salah untuk guru yang dipilih.',
      adminDashTitle: 'Dasbor Admin Guru',
      adminDashDesc: 'Kelola daftar nama murid, akun guru, aturan kuis, dan laporan nilai kelas.',
      exportCsvBtn: 'Ekspor Nilai (CSV)',
      lockAdminBtn: 'Kunci Admin',
      rosterHeading: 'Daftar Murid',
      resetRosterBtn: 'Reset 15 Bawaan',
      newStudentPlaceholder: 'Tambah nama lengkap murid baru...',
      addBtn: 'Tambah',
      rulesSecurityHeading: 'Aturan Kuis & Keamanan',
      secPerQTitle: 'Detik per Soal',
      secPerQDesc: 'Atur waktu kecepatan menjawab per soal untuk murid.',
      allowHintsTitle: 'Izinkan Petunjuk Murid',
      allowHintsDesc: 'Tampilkan atau sembunyikan tombol "Lihat Petunjuk" saat kuis.',
      shuffleOrderTitle: 'Acak Urutan Soal & Jawaban',
      shuffleOrderDesc: 'Acak urutan soal serta posisi pilihan jawaban setiap kali kuis dimulai.',
      changePwLabel: 'Ubah Kata Sandi',
      newPwPlaceholder: 'Kata sandi baru (4+ huruf)',
      savePwBtn: 'Simpan Sandi',
      pwUpdatedMsg: 'Kata sandi diperbarui!',
      activeTeachersTitle: 'Akun Guru Aktif',
      studentRecordsHeading: 'Catatan Percobaan Murid',
      clearAllScoresBtn: 'Hapus Semua Nilai',
      colStudentName: 'Nama Murid',
      colScore: 'Skor',
      colCorrect: 'Benar',
      colAccuracy: 'Akurasi',
      colHints: 'Petunjuk',
      colStreak: 'Beruntun Terbaik',
      colDate: 'Tanggal',
      colAction: 'Aksi',
      siteFooter: 'CraftQuiz Edu • Block Coding Minecraft Education • Edisi SD',
      a11yTitle: 'Aksesibilitas & Preferensi',
      contrastTitle: 'Mode Kontras Tinggi (Dark Obsidian)',
      contrastDesc: 'Latar gelap dengan warna emas kontras tinggi agar nyaman dilihat.',
      largeTextTitle: 'Ukuran Teks Besar',
      largeTextDesc: 'Memperbesar teks untuk layar kelas dan kenyamanan membaca.',
      soundTitle: 'Efek Suara Kuis',
      soundDesc: 'Suara lembut untuk jawaban benar, salah, dan beruntun.',
      noAccountFound: 'Tidak ditemukan akun yang cocok dengan "{q}"',
      groupStudents: 'Murid',
      groupTeachers: 'Guru (Pratinjau / Demo)',
      teacherTag: 'Guru',
      studentNotSelected: 'Murid: Belum dipilih',
      studentPrefix: 'Murid: {name}',
      quizModeTimer: 'Mode Kuis • {sec} dtk/soal',
      reQuizModeTimer: 'Ulangi Checkpoint ({count} Soal Salah) • {sec} dtk/soal',
      wrongQuestionsCat: 'Soal Salah',
      cpPausedTitle: 'Checkpoint Tersimpan: Nomor {nextQ} dari {total}',
      cpPausedDescWrong: '{mode} dijeda • {wrong} soal salah antre untuk diulang',
      cpPausedDescClean: '{mode} dijeda • Lanjutkan tepat dari tempat terakhir!',
      cpWrongTitle: 'Checkpoint: {count} Soal Salah Tersimpan',
      cpWrongDesc: '{mastered}/{total} benar di percobaan pertama — ulangi hanya yang masih salah!',
      cpClearedTitle: 'Checkpoint Tuntas ({mastered}/{total}) 🎉',
      cpClearedDesc: 'Semua soal terjawab benar! Klik Mulai Kuis kapan saja untuk latihan lagi.',
      liveScore: 'Skor: {score} XP',
      liveStreak: 'Beruntun: {streak}x',
      liveBest: 'Terbaik: {best} XP',
      wrongQCounter: 'Soal Salah {idx} dari {total} (Asli #{id})',
      qCounter: 'Soal {idx} dari {total}',
      timeUpStatus: 'Waktu bonus kecepatan habis — tetap pilih jawabanmu!',
      timeUpBadge: '1 kesempatan tersisa',
      timeUpHintBody: 'Santai saja! Kamu punya 1 jawaban per soal—pakai Lihat Petunjuk di atas jika butuh bantuan.',
      timeUpNoHintBody: 'Santai saja! Kamu punya 1 kesempatan menjawab soal ini.',
      lockedCorrectStatus: 'Bagus! Sudah Dijawab Benar!',
      lockedWrongStatus: 'Kurang Tepat (Terkunci — 1 Jawaban per Soal)',
      lockedWrongBody: 'Tersimpan di checkpoint Re-Quiz agar kamu bisa berlatih soal ini lagi nanti!',
      streakAwesome: 'Mantap! {streak}x Beruntun!',
      greatJobCorrect: 'Hebat! Jawaban Benar!',
      incorrectSavedReQuiz: 'Kurang Tepat! Tersimpan untuk Diulang.',
      lockedWrongAnswerHidden: 'Terkunci (1 jawaban per soal). Jawaban benar tetap disembunyikan—kamu bisa mencoba lagi lewat Ulangi Soal yang Salah!',
      jumpToQ: 'Buka Soal Nomor {num}',
      rankNone: 'Belum Ada Kuis Selesai',
      rankChamp: 'Juara Super MakeCode',
      rankAwesome: 'Arsitek Agent Hebat',
      rankExplorer: 'Penjelajah Kode Berbakat',
      rankJunior: 'Builder Blok Pemula',
      resCpSaved: 'Checkpoint tersimpan untuk {student}: {mastered}/{total} tuntas • {wrong} soal salah tersisa untuk diulang.',
      resCpAllCleared: '🎉 Checkpoint Tuntas! {student} menjawab semua {total}/{total} soal dengan benar!',
      resCpWrongCleared: '🎉 Soal Salah Tuntas! {student} sudah menguasai {mastered}/{total} soal sejauh ini.',
      noAnswerData: 'Belum ada data jawaban.',
      selectNameHistory: 'Pilih namamu di Beranda untuk melihat riwayat percobaanmu.',
      noAttemptsYet: 'Belum ada percobaan tercatat untuk akunmu.',
      attemptNum: 'Percobaan #{num}',
      noQuestionsAnswered: 'Belum ada soal yang dijawab.',
      reviewQHead: 'Soal #{id} ({num}) • {cat}',
      reviewCorrectBadge: '✓ Benar',
      reviewHintUsed: ' • Pakai Petunjuk',
      reviewCorrectAns: 'Jawaban Benar:',
      reviewExplanation: 'Penjelasan:',
      reviewWrongBadge: '✕ Salah • Tersimpan ke Re-Quiz',
      reviewYourAns: 'Jawabanmu:',
      reviewHiddenNote: 'Jawaban benar tetap disembunyikan! Klik <strong>Ulangi Soal yang Salah</strong> di atas untuk mencoba lagi.',
      lbEmpty: 'Belum ada skor tercatat. Selesaikan kuis agar namamu muncul di papan skor!',
      lbYouTag: ' (Kamu)',
      lbFirstTry: 'Percobaan Awal: {acc}% • {date}',
      adminSignedIn: 'Masuk: {name}',
      adminStorageCloud: 'Penyimpanan: Cloud Sync (Vercel + Redis)',
      adminStorageLocal: 'Penyimpanan: Browser Lokal',
      adminCpTag: '(Checkpoint No.{next}/{total})',
      adminWrongLeft: '({count} salah tersisa)',
      adminDone: '(Selesai)',
      adminPending: '(Belum)',
      removeBtn: 'Hapus',
      deleteBtn: 'Hapus',
      adminNoRecords: 'Belum ada catatan percobaan murid.',
      quizLockedTitle: 'Kuis & Mengulang Soal Dikunci Guru',
      quizLockedDesc: 'Nilai leaderboard terakhir sudah disimpan oleh {teacher}{when}. Mengerjakan atau mengulang kuis dari rumah telah ditutup.',
      viewFinalLeaderboardBtn: 'Lihat Leaderboard Final',
      viewMyResultsBtn: 'Lihat Hasil Saya',
      lockHomeMsg: '🔒 Dikunci oleh Guru ({teacher}{when}) — Leaderboard final tersimpan! Mengerjakan atau mengulang kuis di rumah ditutup.',
      lockResultsMsg: '🔒 Leaderboard final disimpan & dikunci oleh {teacher}{when} — Mengulang kuis ditutup.',
      lockBoardBanner: '🔒 LEADERBOARD FINAL TERSIMPAN & DIKUNCI oleh {teacher}{when} — Skor sudah final.',
      lockBadgeLocked: 'Leaderboard: Terkunci (Final)',
      lockBadgeOpen: 'Leaderboard: Terbuka',
      btnLockLeaderboard: '🔒 Kunci & Simpan Leaderboard',
      btnUnlockLeaderboard: '🔓 Buka Kunci Leaderboard'
    }
  };

  function getLang() {
    return state.prefs.lang === 'id' ? 'id' : 'en';
  }

  function t(key, vars = {}) {
    const dict = UI_TEXT[getLang()] || UI_TEXT.en;
    let str = Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : (UI_TEXT.en[key] || key);
    Object.keys(vars).forEach((k) => {
      str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), String(vars[k]));
    });
    return str;
  }

  function getCategoryLabel(cat) {
    if (!cat) return '';
    if (cat === 'Wrong Questions') return t('wrongQuestionsCat');
    if (getLang() === 'id' && DATA.idPack && DATA.idPack.categories && DATA.idPack.categories[cat]) {
      return DATA.idPack.categories[cat];
    }
    return cat;
  }

  function getDifficultyLabel(diff) {
    if (getLang() === 'id' && DATA.idPack && DATA.idPack.difficulties && DATA.idPack.difficulties[diff]) {
      return DATA.idPack.difficulties[diff];
    }
    return diff;
  }

  function getQField(q, field) {
    if (getLang() === 'id' && DATA.idPack && DATA.idPack.questions && DATA.idPack.questions[q.id]) {
      const val = DATA.idPack.questions[q.id][field];
      if (val !== undefined) return val;
    }
    return q[field];
  }

  function getDisplayOptions(q) {
    const opts = getQField(q, 'options') || q.options || [];
    if (Array.isArray(q.displayOrder) && q.displayOrder.length === opts.length) {
      return q.displayOrder.map((origIdx) => opts[origIdx]);
    }
    return q.displayOptions || opts;
  }

  const el = {
    homeSchoolTabs: document.getElementById('homeSchoolTabs'),
    leaderboardSchoolTabs: document.getElementById('leaderboardSchoolTabs'),
    adminSchoolSelect: document.getElementById('adminSchoolSelect'),
    adminSchoolBadge: document.getElementById('adminSchoolBadge'),
    activeSchoolBadge: document.getElementById('activeSchoolBadge'),
    langIdBtn: document.getElementById('langIdBtn'),
    langEnBtn: document.getElementById('langEnBtn'),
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
    homeLockBanner: document.getElementById('homeLockBanner'),
    homeLockBannerText: document.getElementById('homeLockBannerText'),
    setupErrorMsg: document.getElementById('setupErrorMsg'),
    startQuizBtn: document.getElementById('startQuizBtn'),

    quizLockNoticeCard: document.getElementById('quizLockNoticeCard'),
    quizLockDesc: document.getElementById('quizLockDesc'),
    quizLockGoBoardBtn: document.getElementById('quizLockGoBoardBtn'),
    quizLockGoResultsBtn: document.getElementById('quizLockGoResultsBtn'),
    quizControlCard: document.getElementById('quizControlCard'),
    quizStageCard: document.getElementById('quizStageCard'),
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
    resultsLockBanner: document.getElementById('resultsLockBanner'),
    resultsLockBannerText: document.getElementById('resultsLockBannerText'),
    retryWrongBtn: document.getElementById('retryWrongBtn'),
    playAgainBtn: document.getElementById('playAgainBtn'),
    goLeaderboardBtn: document.getElementById('goLeaderboardBtn'),
    changeStudentBtn: document.getElementById('changeStudentBtn'),
    goGlossaryBtn: document.getElementById('goGlossaryBtn'),
    categoryBreakdown: document.getElementById('categoryBreakdown'),
    myHistoryTitle: document.getElementById('myHistoryTitle'),
    myHistoryList: document.getElementById('myHistoryList'),
    leaderboardLockBanner: document.getElementById('leaderboardLockBanner'),
    leaderboardLockBannerText: document.getElementById('leaderboardLockBannerText'),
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
    adminLeaderboardLockBadge: document.getElementById('adminLeaderboardLockBadge'),
    pinOwnerLabel: document.getElementById('pinOwnerLabel'),
    teacherAccountsPills: document.getElementById('teacherAccountsPills'),
    adminLockLeaderboardBtn: document.getElementById('adminLockLeaderboardBtn'),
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
  function loadPrefsOnly() {
    try {
      const savedPrefs = JSON.parse(localStorage.getItem(GLOBAL_KEYS.PREFS));
      if (savedPrefs) state.prefs = Object.assign(state.prefs, savedPrefs);
    } catch (_) {}

    try {
      const params = new URLSearchParams(window.location.search);
      const urlSchool = (params.get('school') || '').trim().toLowerCase();
      const savedSchool = (localStorage.getItem(GLOBAL_KEYS.SCHOOL) || '').trim().toLowerCase();
      const candidate = urlSchool || savedSchool || 'dyatmika';
      state.schoolId = getSchoolConfigMeta(candidate).id;
    } catch (_) {
      state.schoolId = 'dyatmika';
    }
  }

  function loadSchoolDataFromStorage() {
    const keys = getStorageKeys(state.schoolId);
    const meta = getSchoolConfigMeta(state.schoolId);

    state.selectedStudent = '';
    state.isLoggedIn = false;
    state.adminUnlocked = false;
    state.adminPasswordSession = '';
    state.cloudAttempts = [];
    state.cloudStudentAttempts = [];
    state.cloudLeaderboard = [];
    state.checkpoints = {};
    state.adminConfig = getDefaultAdminConfig();

    try {
      const savedRoster = JSON.parse(localStorage.getItem(keys.ROSTER));
      state.roster = Array.isArray(savedRoster) && savedRoster.length > 0
        ? savedRoster
        : meta.defaultStudents.slice();
    } catch (_) {
      state.roster = meta.defaultStudents.slice();
    }

    try {
      const savedTeachers = JSON.parse(localStorage.getItem(keys.TEACHERS));
      state.teachers = Array.isArray(savedTeachers) && savedTeachers.length > 0
        ? savedTeachers
        : meta.defaultTeachers.map((t) => ({ ...t }));
    } catch (_) {
      state.teachers = meta.defaultTeachers.map((t) => ({ ...t }));
    }
    state.activeTeacherId = state.teachers[0] ? state.teachers[0].id : 'aan';

    try {
      const savedAdmin = JSON.parse(localStorage.getItem(keys.ADMIN_CFG));
      if (savedAdmin) state.adminConfig = Object.assign(state.adminConfig, savedAdmin);
    } catch (_) {}

    try {
      const savedCheckpoints = JSON.parse(localStorage.getItem(keys.CHECKPOINTS));
      if (savedCheckpoints && typeof savedCheckpoints === 'object') {
        state.checkpoints = savedCheckpoints;
      }
    } catch (_) {}
  }

  function loadStateFromStorage() {
    loadPrefsOnly();
    loadSchoolDataFromStorage();
    applyPrefs();
  }

  function renderSchoolSwitchers() {
    const schools = getSchoolsList();
    const meta = getSchoolConfigMeta(state.schoolId);

    [el.homeSchoolTabs, el.leaderboardSchoolTabs].forEach((container) => {
      if (!container) return;
      container.innerHTML = '';
      schools.forEach((sch) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'school-tab' + (sch.id === state.schoolId ? ' active' : '');
        btn.textContent = sch.name;
        btn.setAttribute('aria-pressed', String(sch.id === state.schoolId));
        btn.addEventListener('click', () => switchSchool(sch.id));
        container.appendChild(btn);
      });
    });

    if (el.adminSchoolSelect) {
      el.adminSchoolSelect.innerHTML = '';
      schools.forEach((sch) => {
        const opt = document.createElement('option');
        opt.value = sch.id;
        opt.textContent = sch.name;
        if (sch.id === state.schoolId) opt.selected = true;
        el.adminSchoolSelect.appendChild(opt);
      });
    }

    if (el.activeSchoolBadge) {
      el.activeSchoolBadge.textContent = meta.name;
    }
    if (el.adminSchoolBadge) {
      el.adminSchoolBadge.textContent = t('adminSchoolBadge', { school: meta.name });
    }
    if (el.resetRosterBtn) {
      el.resetRosterBtn.textContent = t('resetRosterCount', { count: meta.defaultStudents.length });
    }
  }

  function switchSchool(nextSchoolId) {
    const targetMeta = getSchoolConfigMeta(nextSchoolId);
    if (!targetMeta || targetMeta.id === state.schoolId) return;

    clearActiveQuizSession();
    state.schoolId = targetMeta.id;
    try { localStorage.setItem(GLOBAL_KEYS.SCHOOL, state.schoolId); } catch (_) {}

    loadSchoolDataFromStorage();
    if (el.studentSearchInput) el.studentSearchInput.value = '';
    closeDropdown();
    renderSchoolSwitchers();
    renderSelectedStudentSession();
    renderHomeCheckpointCard();
    renderStudentDropdown('');
    updateStatsHeader();
    applyLeaderboardLockState();
    if (state.view === 'results') renderResultsView();
    if (state.view === 'leaderboard') renderLeaderboardView();
    if (state.view === 'admin') renderAdminView();
    if (state.view === 'quiz' && !isLeaderboardLocked()) {
      switchView('home');
    }
    syncPublicStateFromCloud('');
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
    try { localStorage.setItem(getStorageKeys().CHECKPOINTS, JSON.stringify(state.checkpoints)); } catch (_) {}
  }

  function getAttemptSignature(a) {
    if (!a || typeof a !== 'object') return '';
    return `${a.name || ''}|${a.score}|${a.correctCount ?? ''}|${a.total ?? ''}|${a.date || ''}`;
  }

  function getCloudSyncMarks() {
    try {
      const parsed = JSON.parse(localStorage.getItem(getStorageKeys().CLOUD_SYNC_MARKS));
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function saveCloudSyncMarks(marks) {
    try { localStorage.setItem(getStorageKeys().CLOUD_SYNC_MARKS, JSON.stringify(marks || {})); } catch (_) {}
  }

  function hasMeaningfulCheckpoint(cp) {
    if (!cp || typeof cp !== 'object') return false;
    return (
      (Array.isArray(cp.missedIds) && cp.missedIds.length > 0) ||
      (Array.isArray(cp.masteredIds) && cp.masteredIds.length > 0) ||
      Boolean(cp.inProgress)
    );
  }

  async function saveStudentCheckpoint(name, cp, syncToCloud = true) {
    if (!name) return;
    const normalized = normalizeCheckpoint(cp);
    normalized.updatedAt = Date.now();
    state.checkpoints[name] = normalized;
    saveCheckpointsMap();
    if (syncToCloud && !isLeaderboardLocked()) {
      const res = await apiRequest('POST', {
        action: 'saveCheckpoint',
        studentName: name,
        checkpoint: normalized
      });
      if (res.ok && res.cloudEnabled) {
        state.cloudEnabled = true;
        const marks = getCloudSyncMarks();
        marks[name] = normalized.updatedAt;
        saveCloudSyncMarks(marks);
      }
    }
  }

  function savePrefs() {
    try { localStorage.setItem(GLOBAL_KEYS.PREFS, JSON.stringify(state.prefs)); } catch (_) {}
  }

  function saveRoster() {
    try { localStorage.setItem(getStorageKeys().ROSTER, JSON.stringify(state.roster)); } catch (_) {}
  }

  function saveTeachers() {
    try { localStorage.setItem(getStorageKeys().TEACHERS, JSON.stringify(state.teachers)); } catch (_) {}
  }

  function saveAdminConfig() {
    try { localStorage.setItem(getStorageKeys().ADMIN_CFG, JSON.stringify(state.adminConfig)); } catch (_) {}
  }

  function applyPrefs() {
    const lang = getLang();
    state.prefs.lang = lang;
    document.documentElement.lang = lang;
    document.title = t('docTitle');
    document.documentElement.classList.toggle('high-contrast', !!state.prefs.highContrast);
    document.documentElement.classList.toggle('large-text', !!state.prefs.largeText);
    el.toggleContrastBtn.setAttribute('aria-checked', String(!!state.prefs.highContrast));
    el.toggleLargeTextBtn.setAttribute('aria-checked', String(!!state.prefs.largeText));
    el.toggleSoundBtn.setAttribute('aria-checked', String(!!state.prefs.sound));
    if (el.langIdBtn && el.langEnBtn) {
      el.langIdBtn.classList.toggle('active', lang === 'id');
      el.langIdBtn.setAttribute('aria-pressed', String(lang === 'id'));
      el.langEnBtn.classList.toggle('active', lang === 'en');
      el.langEnBtn.setAttribute('aria-pressed', String(lang === 'en'));
    }
  }

  function applyStaticTranslations() {
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (!key) return;
      if (key === 'feat2Desc' || key === 'reviewHiddenNote') {
        node.innerHTML = t(key);
      } else {
        node.textContent = t(key);
      }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
      const key = node.getAttribute('data-i18n-placeholder');
      if (key) node.setAttribute('placeholder', t(key));
    });
    if (el.navLogoutBtn) {
      el.navLogoutBtn.title = t('logoutTitle');
    }
    el.activeTimerConfigBadge.textContent = state.quizMode === 'wrong'
      ? t('reQuizModeTimer', { count: state.deck.length, sec: state.adminConfig.secondsPerQuestion })
      : t('quizModeTimer', { sec: state.adminConfig.secondsPerQuestion });
    renderSchoolSwitchers();
    applyLeaderboardLockState();
  }

  function isLeaderboardLocked() {
    return Boolean(state.adminConfig && state.adminConfig.leaderboardLocked);
  }

  function buildRankedLeaderboardSnapshot() {
    const raw = state.cloudEnabled
      ? (state.cloudAttempts.length > 0 ? state.cloudAttempts : state.cloudLeaderboard)
      : getLeaderboard();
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
    return Array.from(bestByStudent.values()).sort(
      (a, b) => b.score - a.score || b.accuracy - a.accuracy
    );
  }

  function getLockMetaVars() {
    const teacher = (state.adminConfig && state.adminConfig.leaderboardLockedBy) || 'Teacher';
    const at = (state.adminConfig && state.adminConfig.leaderboardLockedAt) || '';
    return {
      teacher,
      when: at ? ` • ${at}` : ''
    };
  }

  function applyLeaderboardLockState() {
    const locked = isLeaderboardLocked();
    const vars = getLockMetaVars();

    if (el.homeLockBanner) {
      el.homeLockBanner.style.display = locked ? 'flex' : 'none';
      if (locked && el.homeLockBannerText) {
        el.homeLockBannerText.textContent = t('lockHomeMsg', vars);
      }
    }
    if (el.startQuizBtn) el.startQuizBtn.disabled = locked;
    if (el.homeResumeCheckpointBtn) el.homeResumeCheckpointBtn.disabled = locked;
    if (el.homeRetryWrongBtn) el.homeRetryWrongBtn.disabled = locked;

    if (el.quizLockNoticeCard && el.quizControlCard && el.quizStageCard) {
      el.quizLockNoticeCard.style.display = locked ? 'block' : 'none';
      el.quizControlCard.style.display = locked ? 'none' : 'block';
      el.quizStageCard.style.display = locked ? 'none' : 'block';
      if (locked && el.quizLockDesc) {
        el.quizLockDesc.textContent = t('quizLockedDesc', vars);
      }
    }
    if (locked) stopTimer();

    if (el.resultsLockBanner) {
      el.resultsLockBanner.style.display = locked ? 'flex' : 'none';
      if (locked && el.resultsLockBannerText) {
        el.resultsLockBannerText.textContent = t('lockResultsMsg', vars);
      }
    }
    if (el.retryWrongBtn) el.retryWrongBtn.disabled = locked;
    if (el.playAgainBtn) el.playAgainBtn.disabled = locked;

    if (el.leaderboardLockBanner) {
      el.leaderboardLockBanner.style.display = locked ? 'flex' : 'none';
      if (locked && el.leaderboardLockBannerText) {
        el.leaderboardLockBannerText.textContent = t('lockBoardBanner', vars);
      }
    }
  }

  function switchLanguage(lang) {
    const nextLang = lang === 'id' ? 'id' : 'en';
    if (state.prefs.lang === nextLang) return;
    state.prefs.lang = nextLang;
    applyPrefs();
    savePrefs();
    applyStaticTranslations();
    renderSelectedStudentSession();
    renderHomeCheckpointCard();
    renderStudentDropdown(el.studentSearchInput.disabled ? '' : (el.studentSearchInput.value === state.selectedStudent ? '' : el.studentSearchInput.value));
    renderGlossary();
    renderTopicPills();
    updateStatsHeader();
    if (state.deck.length > 0 && state.currentIndex < state.deck.length) {
      updateQuizQuestionCopyInPlace();
    }
    if (state.view === 'results') renderResultsView();
    if (state.view === 'leaderboard') renderLeaderboardView();
    if (state.view === 'admin') renderAdminView();
  }

  function getLeaderboard() {
    try { return JSON.parse(localStorage.getItem(getStorageKeys().LEADERBOARD)) || []; } catch (_) { return []; }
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
    try { return Number(localStorage.getItem(getStorageKeys().RECORD)) || 0; } catch (_) { return 0; }
  }

  function updateRecordIfHigher(score) {
    const current = getRecord();
    if (!state.selectedStudent && score > current) {
      try { localStorage.setItem(getStorageKeys().RECORD, String(score)); } catch (_) {}
    }
    el.liveRecordPill.textContent = t('liveBest', { best: Math.max(current, score) });
  }

  function saveToLeaderboard(entry) {
    if (isLeaderboardLocked()) return;
    const list = getLeaderboard();
    list.unshift(entry);
    try { localStorage.setItem(getStorageKeys().LEADERBOARD, JSON.stringify(list)); } catch (_) {}
    if (state.cloudEnabled) {
      state.cloudStudentAttempts.unshift(entry);
      state.cloudLeaderboard.unshift(entry);
    }
  }

  async function apiRequest(method, bodyObj, queryStr = '') {
    try {
      const opts = { method, headers: { 'Content-Type': 'application/json' } };
      if (bodyObj) opts.body = JSON.stringify({ schoolId: state.schoolId, ...bodyObj });
      const res = await fetch(`/api/quiz-data${queryStr}`, opts);
      if (!res.ok) return { ok: false, status: res.status };
      const data = await res.json();
      return { ok: true, ...data };
    } catch (_) {
      return { ok: false };
    }
  }

  async function pushUnsyncedLocalProgressToCloud(serverLeaderboard = []) {
    if (isLeaderboardLocked()) return false;

    const serverIds = new Set(
      (serverLeaderboard || []).filter((item) => item && item.id).map((item) => item.id)
    );
    const serverSigs = new Set(
      (serverLeaderboard || []).filter(Boolean).map(getAttemptSignature)
    );

    const syncMarks = getCloudSyncMarks();
    const syncedKeys = new Set(Array.isArray(syncMarks.syncedAttemptKeys) ? syncMarks.syncedAttemptKeys : []);
    const getEntryKey = (entry) => (entry.id ? `id:${entry.id}` : `sig:${getAttemptSignature(entry)}`);

    const localAttempts = getLeaderboard();
    const missingAttempts = localAttempts.filter((entry) => {
      if (!entry || !entry.name || typeof entry.score !== 'number') return false;
      const sig = getAttemptSignature(entry);
      const entryKey = getEntryKey(entry);
      if (syncedKeys.has(entryKey) || syncedKeys.has(`sig:${sig}`)) return false;
      if (entry.id && serverIds.has(entry.id)) {
        syncedKeys.add(entryKey);
        return false;
      }
      if (serverSigs.has(sig)) {
        syncedKeys.add(entryKey);
        syncedKeys.add(`sig:${sig}`);
        return false;
      }
      return true;
    });

    const checkpointsToSync = {};
    const syncedTimes = {};
    Object.keys(state.checkpoints || {}).forEach((name) => {
      const cp = normalizeCheckpoint(state.checkpoints[name]);
      if (!hasMeaningfulCheckpoint(cp)) return;
      const effectiveUpdatedAt = cp.updatedAt || 1;
      const lastSyncedAt = Number(syncMarks[name]) || 0;
      if (effectiveUpdatedAt > lastSyncedAt) {
        checkpointsToSync[name] = { ...cp, updatedAt: cp.updatedAt || Date.now() };
        syncedTimes[name] = checkpointsToSync[name].updatedAt;
      }
    });

    const checkpointKeys = Object.keys(checkpointsToSync);
    if (missingAttempts.length === 0 && checkpointKeys.length === 0) {
      if (syncedKeys.size > (Array.isArray(syncMarks.syncedAttemptKeys) ? syncMarks.syncedAttemptKeys.length : 0)) {
        saveCloudSyncMarks({ ...syncMarks, syncedAttemptKeys: Array.from(syncedKeys).slice(-400) });
      }
      return false;
    }

    const res = await apiRequest('POST', {
      action: 'syncLocalProgress',
      attempts: missingAttempts,
      checkpoints: checkpointsToSync
    });
    if (!res.ok || !res.cloudEnabled) {
      return false;
    }

    missingAttempts.forEach((entry) => {
      syncedKeys.add(getEntryKey(entry));
      syncedKeys.add(`sig:${getAttemptSignature(entry)}`);
    });
    const nextMarks = {
      ...syncMarks,
      ...syncedTimes,
      syncedAttemptKeys: Array.from(syncedKeys).slice(-400)
    };
    saveCloudSyncMarks(nextMarks);
    return (Number(res.syncedAttempts) || 0) > 0 || (Number(res.syncedCheckpoints) || 0) > 0;
  }

  async function syncPublicStateFromCloud(studentName = '', allowAutoPush = true) {
    const requestSchoolId = state.schoolId;
    const params = new URLSearchParams();
    params.set('school', requestSchoolId);
    if (studentName) params.set('student', studentName);
    const res = await apiRequest('GET', null, `?${params.toString()}`);
    if (requestSchoolId !== state.schoolId) return;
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
      if (!state.teachers.some((t) => t.id === state.activeTeacherId)) {
        state.activeTeacherId = state.teachers[0].id;
      }
    }
    if (res.adminConfig) {
      state.adminConfig = Object.assign(getDefaultAdminConfig(), res.adminConfig);
    }
    if (studentName && Array.isArray(res.studentAttempts)) {
      state.cloudStudentAttempts = res.studentAttempts;
    }
    if (studentName && res.studentCheckpoint) {
      const serverCp = normalizeCheckpoint(res.studentCheckpoint);
      const localCp = getStudentCheckpoint(studentName);
      const localNewer = hasMeaningfulCheckpoint(localCp) && (Number(localCp.updatedAt) || 0) > (Number(serverCp.updatedAt) || 0);
      if (!localNewer) {
        state.checkpoints[studentName] = serverCp;
        saveCheckpointsMap();
        const marks = getCloudSyncMarks();
        marks[studentName] = serverCp.updatedAt || Date.now();
        saveCloudSyncMarks(marks);
      }
    }
    if (Array.isArray(res.leaderboard)) {
      state.cloudLeaderboard = res.leaderboard;
    }

    if (allowAutoPush && !isLeaderboardLocked()) {
      const pushed = await pushUnsyncedLocalProgressToCloud(res.leaderboard || []);
      if (pushed) {
        await syncPublicStateFromCloud(studentName, false);
        return;
      }
    }

    renderStudentDropdown(el.studentSearchInput.value === state.selectedStudent ? '' : el.studentSearchInput.value);
    renderHomeCheckpointCard();
    updateStatsHeader();
    applyLeaderboardLockState();
    if (state.view === 'results') renderResultsView();
    if (state.view === 'leaderboard') renderLeaderboardView();
    if (state.view === 'admin') renderAdminView();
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
      empty.textContent = t('noAccountFound', { q: filterText });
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
          badge.textContent = t('teacherTag');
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

    appendGroup(t('groupStudents'), matchedStudents, false);
    appendGroup(t('groupTeachers'), matchedTeachers, true);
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
      const modeText = cp.inProgress.mode === 'wrong'
        ? t('reQuizWrong')
        : `${getCategoryLabel(cp.inProgress.category || 'All')}`;
      el.homeCheckpointTitle.textContent = t('cpPausedTitle', { nextQ, total: totalDeck });
      el.homeCheckpointDesc.textContent = wrongCount > 0
        ? t('cpPausedDescWrong', { mode: modeText, wrong: wrongCount })
        : t('cpPausedDescClean', { mode: modeText });
      el.homeResumeCheckpointBtn.textContent = t('continueFromQ', { q: nextQ });
      if (wrongCount > 0) {
        el.homeRetryWrongBtn.textContent = t('reQuizWrongShort', { count: wrongCount });
      }
    } else if (wrongCount > 0) {
      el.homeCheckpointTitle.textContent = t('cpWrongTitle', { count: wrongCount });
      el.homeCheckpointDesc.textContent = t('cpWrongDesc', { mastered: masteredCount, total: totalBank });
      el.homeRetryWrongBtn.textContent = t('reQuizWrongFull', { count: wrongCount });
    } else {
      el.homeCheckpointTitle.textContent = t('cpClearedTitle', { mastered: masteredCount, total: totalBank });
      el.homeCheckpointDesc.textContent = t('cpClearedDesc');
    }
    applyLeaderboardLockState();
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
      el.activeStudentBadge.textContent = t('studentPrefix', { name: state.selectedStudent });
    } else {
      el.selectedStudentNameLabel.textContent = '';
      el.navStudentNameLabel.textContent = '';
      el.activeStudentBadge.textContent = t('studentNotSelected');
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
    if (viewName !== 'quiz' || isLeaderboardLocked()) {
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

    applyLeaderboardLockState();
    if (viewName === 'results') renderResultsView();
    if (viewName === 'leaderboard') {
      renderLeaderboardView();
      if (state.cloudEnabled) syncPublicStateFromCloud(state.selectedStudent || '');
    }
    if (viewName === 'admin') renderAdminView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Quiz Session Setup (Always starts from Question 1!)
  function prepareQuestionEntry(rawQ, savedOrder = null) {
    const indices = rawQ.options.map((_, idx) => idx);
    const hasSavedOrder = Array.isArray(savedOrder) && savedOrder.length === indices.length;
    const orderedIndices = hasSavedOrder
      ? savedOrder.slice()
      : (state.adminConfig.shuffleQuestions ? shuffleArray(indices) : indices);
    return {
      ...rawQ,
      displayOrder: orderedIndices,
      displayOptions: orderedIndices.map((idx) => rawQ.options[idx]),
      displayCorrectIndex: orderedIndices.indexOf(rawQ.correctIndex)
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
      deckOrders: state.deck.map((item) => item.displayOrder),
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
    if (isLeaderboardLocked()) {
      applyLeaderboardLockState();
      switchView('quiz');
      return;
    }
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
    state.deck = ordered.map((q) => prepareQuestionEntry(q));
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

    el.activeStudentBadge.textContent = t('studentPrefix', { name: state.selectedStudent });
    el.activeTimerConfigBadge.textContent = t('quizModeTimer', { sec: state.adminConfig.secondsPerQuestion });
    updateStatsHeader();
    renderTopicPills();
    switchView('quiz');
    renderCurrentQuestion();
  }

  function startWrongQuestionsQuiz() {
    if (isLeaderboardLocked()) {
      applyLeaderboardLockState();
      switchView('quiz');
      return;
    }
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
    state.deck = ordered.map((q) => prepareQuestionEntry(q));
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

    el.activeStudentBadge.textContent = t('studentPrefix', { name: state.selectedStudent });
    el.activeTimerConfigBadge.textContent = t('reQuizModeTimer', { count: state.deck.length, sec: state.adminConfig.secondsPerQuestion });
    updateStatsHeader();
    renderTopicPills();
    switchView('quiz');
    renderCurrentQuestion();
  }

  function resumeQuizFromCheckpoint() {
    if (isLeaderboardLocked()) {
      applyLeaderboardLockState();
      switchView('quiz');
      return;
    }
    if (!state.selectedStudent) return;
    const cp = getStudentCheckpoint(state.selectedStudent);
    const prog = cp.inProgress;
    if (!prog || !Array.isArray(prog.deckIds) || prog.deckIds.length === 0) {
      startQuizFromBeginning('All');
      return;
    }

    const qMap = new Map(DATA.questions.map((q) => [q.id, q]));
    const savedOrders = Array.isArray(prog.deckOrders) ? prog.deckOrders : [];
    const restoredPairs = prog.deckIds
      .map((id, idx) => ({ q: qMap.get(id), order: savedOrders[idx] || null }))
      .filter((item) => Boolean(item.q));
    if (restoredPairs.length === 0) {
      startQuizFromBeginning('All');
      return;
    }

    state.isLoggedIn = true;
    state.quizMode = prog.mode === 'wrong' ? 'wrong' : 'full';
    state.category = prog.category || 'All';
    state.deck = restoredPairs.map((item) => prepareQuestionEntry(item.q, item.order));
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

    el.activeStudentBadge.textContent = t('studentPrefix', { name: state.selectedStudent });
    el.activeTimerConfigBadge.textContent = state.quizMode === 'wrong'
      ? t('reQuizModeTimer', { count: state.deck.length, sec: state.adminConfig.secondsPerQuestion })
      : t('quizModeTimer', { sec: state.adminConfig.secondsPerQuestion });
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
    el.liveScorePill.textContent = t('liveScore', { score: state.score });
    el.liveStreakPill.textContent = t('liveStreak', { streak: state.streak });
    el.liveRecordPill.textContent = t('liveBest', { best: Math.max(getRecord(), state.score) });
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
      btn.textContent = `${getCategoryLabel(cat)} (${count})`;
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
          el.feedbackStatus.textContent = t('timeUpStatus');
          el.xpToast.textContent = t('timeUpBadge');
          el.explanationText.textContent = state.adminConfig.allowHints && !state.currentHintRevealed
            ? t('timeUpHintBody')
            : t('timeUpNoHintBody');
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
      return t('viewFinalResults');
    }
    if (state.currentIndex === state.deck.length - 1) {
      const nextOpen = getNextUnansweredIndex(state.currentIndex);
      if (nextOpen >= 0) return t('goToQuestion', { q: nextOpen + 1 });
    }
    return t('nextQuestionBtn');
  }

  function jumpToQuestion(targetIndex) {
    if (targetIndex < 0 || targetIndex >= state.deck.length) return;
    stopTimer();
    state.currentIndex = targetIndex;
    renderCurrentQuestion();
  }

  function updateQuizQuestionCopyInPlace() {
    const q = state.deck[state.currentIndex];
    if (!q) return;
    const existingAns = state.answers[state.currentIndex];

    el.questionCounter.textContent = state.quizMode === 'wrong'
      ? t('wrongQCounter', { idx: state.currentIndex + 1, total: state.deck.length, id: q.id })
      : t('qCounter', { idx: state.currentIndex + 1, total: state.deck.length });
    el.categoryBadge.textContent = getCategoryLabel(q.category);
    el.questionTypeTag.textContent = getQField(q, 'typeLabel');
    el.questionText.textContent = getQField(q, 'question');
    el.difficultyBadge.textContent = getDifficultyLabel(q.difficulty);

    el.hintText.textContent = getQField(q, 'hint');
    if (state.adminConfig.allowHints) {
      el.hintBtnLabel.textContent = state.currentHintRevealed || (existingAns && existingAns.usedHint)
        ? t('hintShownBtn')
        : t('showHintBtn');
    }

    const opts = getDisplayOptions(q);
    el.optionsGrid.querySelectorAll('.option-btn').forEach((btn, idx) => {
      const lbl = btn.querySelector('.option-label');
      if (lbl && opts[idx] !== undefined) {
        lbl.textContent = opts[idx];
      }
    });

    el.nextQuestionBtn.textContent = getNextButtonLabel();

    if (existingAns) {
      if (existingAns.isCorrect) {
        el.feedbackStatus.textContent = t('lockedCorrectStatus');
        el.explanationText.textContent = getQField(q, 'explanation');
      } else {
        el.feedbackStatus.textContent = t('lockedWrongStatus');
        el.explanationText.textContent = t('lockedWrongBody');
      }
    } else if (!state.answeredCurrent && state.secondsLeft <= 0 && el.feedbackPanel.classList.contains('visible')) {
      el.feedbackStatus.textContent = t('timeUpStatus');
      el.xpToast.textContent = t('timeUpBadge');
      el.explanationText.textContent = state.adminConfig.allowHints && !state.currentHintRevealed
        ? t('timeUpHintBody')
        : t('timeUpNoHintBody');
    }

    el.questionDots.querySelectorAll('.q-dot').forEach((dot, idx) => {
      const lbl = t('jumpToQ', { num: idx + 1 });
      dot.title = lbl;
      dot.setAttribute('aria-label', lbl);
    });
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
      ? t('wrongQCounter', { idx: state.currentIndex + 1, total: state.deck.length, id: q.id })
      : t('qCounter', { idx: state.currentIndex + 1, total: state.deck.length });
    el.categoryBadge.textContent = getCategoryLabel(q.category);
    el.questionTypeTag.textContent = getQField(q, 'typeLabel');
    el.questionText.textContent = getQField(q, 'question');

    el.difficultyBadge.textContent = getDifficultyLabel(q.difficulty);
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
    el.hintText.textContent = getQField(q, 'hint');
    if (state.adminConfig.allowHints) {
      el.hintRow.style.display = 'flex';
      el.revealHintBtn.disabled = Boolean(existingAns);
      el.hintBtnLabel.textContent = existingAns && existingAns.usedHint ? t('hintShownBtn') : t('showHintBtn');
    } else {
      el.hintRow.style.display = 'none';
    }

    // Answer Options (2x2) — 1 answer allowed per question
    el.optionsGrid.innerHTML = '';
    getDisplayOptions(q).forEach((optText, idx) => {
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
        el.feedbackStatus.textContent = t('lockedCorrectStatus');
        el.xpToast.textContent = `+${existingAns.earnedXp || 0} XP`;
        el.explanationText.textContent = getQField(q, 'explanation');
      } else {
        el.explanationBox.className = 'explanation-box is-wrong';
        el.feedbackStatus.textContent = t('lockedWrongStatus');
        el.xpToast.textContent = '+0 XP';
        el.explanationText.textContent = t('lockedWrongBody');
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
    el.hintBtnLabel.textContent = t('hintShownBtn');
    playTone('hint');
  }

  function handleAnswer(chosenIndex) {
    if (isLeaderboardLocked()) {
      applyLeaderboardLockState();
      return;
    }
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
        ? t('streakAwesome', { streak: state.streak })
        : t('greatJobCorrect');
      el.xpToast.textContent = `+${earnedXp} XP`;
      el.explanationText.textContent = getQField(q, 'explanation');
    } else {
      el.explanationBox.className = 'explanation-box is-wrong';
      el.feedbackStatus.textContent = t('incorrectSavedReQuiz');
      el.xpToast.textContent = '+0 XP';
      el.explanationText.textContent = t('lockedWrongAnswerHidden');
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
    if (isLeaderboardLocked()) {
      clearActiveQuizSession();
      applyLeaderboardLockState();
      switchView('leaderboard');
      return;
    }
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
    const submitRes = await apiRequest('POST', { action: 'submitScore', entry });
    if (submitRes.ok && submitRes.cloudEnabled) {
      const marks = getCloudSyncMarks();
      const syncedKeys = new Set(Array.isArray(marks.syncedAttemptKeys) ? marks.syncedAttemptKeys : []);
      if (entry.id) syncedKeys.add(`id:${entry.id}`);
      syncedKeys.add(`sig:${getAttemptSignature(entry)}`);
      marks.syncedAttemptKeys = Array.from(syncedKeys).slice(-400);
      saveCloudSyncMarks(marks);
      if (!state.cloudEnabled) {
        state.cloudEnabled = true;
        await syncPublicStateFromCloud(state.selectedStudent || '', true);
      }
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
      const lbl = t('jumpToQ', { num: idx + 1 });
      dot.title = lbl;
      dot.setAttribute('aria-label', lbl);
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
    const translatedList = getLang() === 'id' && DATA.idPack && Array.isArray(DATA.idPack.glossary)
      ? DATA.idPack.glossary
      : null;

    DATA.glossary.forEach((rawItem, idx) => {
      const item = (translatedList && translatedList[idx]) ? translatedList[idx] : rawItem;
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
    if (accuracy >= 90) return t('rankChamp');
    if (accuracy >= 75) return t('rankAwesome');
    if (accuracy >= 55) return t('rankExplorer');
    return t('rankJunior');
  }

  function renderResultsView() {
    const answered = getAnsweredEntries();
    const total = answered.length;
    const correctCount = answered.filter((a) => a.isCorrect).length;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    el.rankBadge.textContent = total > 0 ? getRankTitle(accuracy) : t('rankNone');
    el.resultsSubtitle.textContent = total > 0
      ? t('resultsSubtitleSummary', {
          student: state.selectedStudent,
          school: getSchoolConfigMeta(state.schoolId).name,
          topic: getCategoryLabel(state.category)
        })
      : t('resultsSubtitleNone');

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
      el.resultsCheckpointText.textContent = t('resCpSaved', {
        student: state.selectedStudent,
        mastered: masteredCount,
        total: totalBank,
        wrong: wrongCount
      });
      el.retryWrongBtn.style.display = 'inline-flex';
      el.retryWrongBtn.textContent = t('reQuizWrongFull', { count: wrongCount });
      el.playAgainBtn.className = 'btn-secondary';
    } else if (cp && wrongCount === 0 && (masteredCount >= totalBank || (state.quizMode === 'wrong' && total > 0))) {
      el.resultsCheckpointBanner.style.display = 'block';
      el.resultsCheckpointBanner.classList.add('is-cleared');
      el.resultsCheckpointText.textContent = masteredCount >= totalBank
        ? t('resCpAllCleared', { student: state.selectedStudent, total: totalBank })
        : t('resCpWrongCleared', { student: state.selectedStudent, mastered: masteredCount, total: totalBank });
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
      el.categoryBreakdown.innerHTML = `<p style="font-size:0.86rem; color: var(--ink-muted); margin:0;">${escapeHtml(t('noAnswerData'))}</p>`;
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
            <span>${escapeHtml(getCategoryLabel(cat))}</span>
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
      ? t('myHistoryNamed', { name: state.selectedStudent })
      : t('myHistoryHeading');
    el.myHistoryList.innerHTML = '';
    if (!state.selectedStudent) {
      el.myHistoryList.innerHTML = `<li class="lb-item" style="color: var(--ink-muted);">${escapeHtml(t('selectNameHistory'))}</li>`;
    } else if (mine.length === 0) {
      el.myHistoryList.innerHTML = `<li class="lb-item" style="color: var(--ink-muted);">${escapeHtml(t('noAttemptsYet'))}</li>`;
    } else {
      mine.slice(0, 10).forEach((entry, idx) => {
        const li = document.createElement('li');
        li.className = 'lb-item';
        li.innerHTML = `
          <span><span class="lb-rank">${escapeHtml(t('attemptNum', { num: mine.length - idx }))}</span><strong>${entry.correctCount ?? '-'}/${entry.total ?? '-'}</strong> <small style="color:var(--ink-muted)">(${entry.accuracy}% • ${escapeHtml(entry.date)})</small></span>
          <strong style="color:var(--accent-amber);">${entry.score} XP</strong>
        `;
        el.myHistoryList.appendChild(li);
      });
    }

    // Answer Review List (keep right answers hidden for wrong items so students practice via Re-Quiz!)
    el.reviewList.innerHTML = '';
    if (total === 0) {
      el.reviewList.innerHTML = `<div class="card review-item" style="color:var(--ink-muted); font-size:0.88rem;">${escapeHtml(t('noQuestionsAnswered'))}</div>`;
    } else {
      answered.forEach((ans, idx) => {
        const card = document.createElement('div');
        card.className = 'card review-item';
        const q = ans.question;
        const opts = getDisplayOptions(q);
        const chosenOpt = `${LETTERS[ans.chosenIndex]}. ${opts[ans.chosenIndex]}`;
        const rightOpt = `${LETTERS[q.displayCorrectIndex]}. ${opts[q.displayCorrectIndex]}`;

        card.innerHTML = ans.isCorrect
          ? `
            <div class="review-item-head">
              <span>${escapeHtml(t('reviewQHead', { id: q.id, num: idx + 1, cat: getCategoryLabel(q.category) }))}</span>
              <span style="color:var(--status-emerald);">
                ${escapeHtml(t('reviewCorrectBadge'))}${ans.usedHint ? escapeHtml(t('reviewHintUsed')) : ''}
              </span>
            </div>
            <p style="margin:0 0 0.45rem; font-weight:700; font-size:0.93rem;">${escapeHtml(getQField(q, 'question'))}</p>
            <p style="margin:0 0 0.25rem; font-size:0.83rem; color:var(--status-emerald);">
              ${escapeHtml(t('reviewCorrectAns'))} <strong>${escapeHtml(rightOpt)}</strong>
            </p>
            <p style="margin:0.4rem 0 0; font-size:0.82rem; color:var(--ink-secondary); background:var(--bg-cream); padding:0.55rem 0.75rem; border-radius:8px; border:1px solid var(--border-warm);">
              <strong>${escapeHtml(t('reviewExplanation'))}</strong> ${escapeHtml(getQField(q, 'explanation'))}
            </p>
          `
          : `
            <div class="review-item-head">
              <span>${escapeHtml(t('reviewQHead', { id: q.id, num: idx + 1, cat: getCategoryLabel(q.category) }))}</span>
              <span style="color:var(--status-rose);">
                ${escapeHtml(t('reviewWrongBadge'))}${ans.usedHint ? escapeHtml(t('reviewHintUsed')) : ''}
              </span>
            </div>
            <p style="margin:0 0 0.45rem; font-weight:700; font-size:0.93rem;">${escapeHtml(getQField(q, 'question'))}</p>
            <p style="margin:0 0 0.25rem; font-size:0.83rem; color:var(--status-rose);">
              ${escapeHtml(t('reviewYourAns'))} <strong>${escapeHtml(chosenOpt)}</strong>
            </p>
            <p style="margin:0.4rem 0 0; font-size:0.82rem; color:var(--accent-amber); background:var(--accent-amber-soft); padding:0.55rem 0.75rem; border-radius:8px; border:1px solid var(--accent-amber-border);">
              ${t('reviewHiddenNote')}
            </p>
          `;
        el.reviewList.appendChild(card);
      });
    }
    applyLeaderboardLockState();
  }

  // Transparent Class Leaderboard (All students can see; Top 5 bold & beautified, #6+ plain)
  function renderLeaderboardView() {
    applyLeaderboardLockState();
    let ranked = [];
    if (isLeaderboardLocked() && Array.isArray(state.adminConfig.frozenLeaderboard)) {
      ranked = state.adminConfig.frozenLeaderboard.slice();
    } else {
      ranked = buildRankedLeaderboardSnapshot();
    }

    el.transparentLeaderboardList.innerHTML = '';
    if (ranked.length === 0) {
      el.transparentLeaderboardList.innerHTML =
        `<li class="lb-row-plain" style="justify-content:center; color:var(--ink-muted);">${escapeHtml(t('lbEmpty'))}</li>`;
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
              <div class="lb-top-name">${escapeHtml(entry.name)}${isMe ? escapeHtml(t('lbYouTag')) : ''}</div>
              <div class="lb-top-meta">${escapeHtml(t('lbFirstTry', { acc: entry.accuracy, date: entry.date || '' }))}</div>
            </div>
          </div>
          <span class="lb-top-score">${entry.score} XP</span>
        `;
      } else {
        li.className = 'lb-row-plain';
        li.innerHTML = `
          <span><span class="lb-plain-rank">#${idx + 1}</span> ${escapeHtml(entry.name)}${isMe ? escapeHtml(t('lbYouTag')) : ''} <small style="color:var(--ink-muted);">(${entry.accuracy}%)</small></span>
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
    renderSchoolSwitchers();
    renderTeacherSelect();
    el.adminLockCard.style.display = state.adminUnlocked ? 'none' : 'block';
    el.adminDashboard.style.display = state.adminUnlocked ? 'block' : 'none';
    if (!state.adminUnlocked) {
      el.adminPinError.classList.remove('visible');
      return;
    }

    const teacher = getActiveTeacher();
    if (teacher) {
      el.adminSignedInBadge.textContent = t('adminSignedIn', { name: teacher.name });
      el.pinOwnerLabel.textContent = teacher.name;
    }

    if (state.cloudEnabled) {
      el.adminSyncStatusBadge.textContent = t('adminStorageCloud');
      el.adminSyncStatusBadge.style.backgroundColor = 'var(--status-emerald-bg)';
      el.adminSyncStatusBadge.style.color = 'var(--status-emerald)';
      el.adminSyncStatusBadge.style.borderColor = 'var(--status-emerald-border)';
    } else {
      el.adminSyncStatusBadge.textContent = t('adminStorageLocal');
      el.adminSyncStatusBadge.style.backgroundColor = 'var(--accent-amber-soft)';
      el.adminSyncStatusBadge.style.color = 'var(--accent-amber)';
      el.adminSyncStatusBadge.style.borderColor = 'rgba(180,83,9,0.25)';
    }

    const lbLocked = isLeaderboardLocked();
    if (el.adminLeaderboardLockBadge) {
      el.adminLeaderboardLockBadge.textContent = lbLocked ? t('lockBadgeLocked') : t('lockBadgeOpen');
      el.adminLeaderboardLockBadge.style.backgroundColor = lbLocked ? 'var(--status-rose-bg)' : 'var(--status-emerald-bg)';
      el.adminLeaderboardLockBadge.style.color = lbLocked ? 'var(--status-rose)' : 'var(--status-emerald)';
      el.adminLeaderboardLockBadge.style.borderColor = lbLocked ? 'var(--status-rose-border)' : 'var(--status-emerald-border)';
    }
    if (el.adminLockLeaderboardBtn) {
      el.adminLockLeaderboardBtn.textContent = lbLocked ? t('btnUnlockLeaderboard') : t('btnLockLeaderboard');
      el.adminLockLeaderboardBtn.classList.toggle('is-locked', lbLocked);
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
        statusBadgeHtml = `<span style="color:var(--accent-amber); font-size:0.74rem; font-weight:700;">${escapeHtml(t('adminCpTag', { next: cp.inProgress.resumeIndex + 1, total: cp.inProgress.deckIds.length }))}</span>`;
      } else if (cp.missedIds.length > 0) {
        statusBadgeHtml = `<span style="color:var(--accent-amber); font-size:0.74rem; font-weight:700;">${escapeHtml(t('adminWrongLeft', { count: cp.missedIds.length }))}</span>`;
      } else if (done || cp.masteredIds.length >= DATA.questions.length) {
        statusBadgeHtml = `<span style="color:var(--status-emerald); font-size:0.74rem; font-weight:700;">${escapeHtml(t('adminDone'))}</span>`;
      } else {
        statusBadgeHtml = `<span style="color:var(--ink-muted); font-size:0.74rem;">${escapeHtml(t('adminPending'))}</span>`;
      }
      left.innerHTML = `<strong>${idx + 1}.</strong> ${escapeHtml(name)} ${statusBadgeHtml}`;

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'danger-pill';
      delBtn.textContent = t('removeBtn');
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
      el.adminScoresTbody.innerHTML = `<tr><td colspan="9" style="text-align:center; color:var(--ink-muted);">${escapeHtml(t('adminNoRecords'))}</td></tr>`;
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
        delRowBtn.textContent = t('deleteBtn');
        delRowBtn.addEventListener('click', async () => {
          if (state.cloudEnabled) {
            const res = await sendAdminCloudAction('deleteAttempt', { id: rec.id, index: idx });
            if (res.ok && Array.isArray(res.attempts)) {
              state.cloudAttempts = res.attempts;
              state.cloudLeaderboard = res.attempts;
            }
            const allLocal = getLeaderboard().filter((item) => {
              if (!item) return false;
              if (rec.id && item.id && item.id === rec.id) return false;
              if (getAttemptSignature(item) === getAttemptSignature(rec)) return false;
              return true;
            });
            try { localStorage.setItem(getStorageKeys().LEADERBOARD, JSON.stringify(allLocal)); } catch (_) {}
          } else {
            const all = getLeaderboard();
            all.splice(idx, 1);
            try { localStorage.setItem(getStorageKeys().LEADERBOARD, JSON.stringify(all)); } catch (_) {}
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
    a.download = `craftquiz-${state.schoolId}-results.csv`;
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

  if (el.adminSchoolSelect) {
    el.adminSchoolSelect.addEventListener('change', () => {
      switchSchool(el.adminSchoolSelect.value);
    });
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
    state.roster = getSchoolConfigMeta(state.schoolId).defaultStudents.slice();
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
    }
    const keys = getStorageKeys();
    try {
      localStorage.removeItem(keys.LEADERBOARD);
      localStorage.removeItem(keys.RECORD);
      localStorage.removeItem(keys.CHECKPOINTS);
      localStorage.removeItem(keys.CLOUD_SYNC_MARKS);
    } catch (_) {}
    state.checkpoints = {};
    state.cloudStudentAttempts = [];
    state.cloudLeaderboard = [];
    renderHomeCheckpointCard();
    updateStatsHeader();
    renderAdminView();
  });

  el.exportCsvBtn.addEventListener('click', exportResultsCsv);

  if (el.adminLockLeaderboardBtn) {
    el.adminLockLeaderboardBtn.addEventListener('click', async () => {
      if (!state.adminUnlocked) return;
      const teacher = getActiveTeacher();
      const willLock = !isLeaderboardLocked();
      if (willLock) {
        clearActiveQuizSession();
        state.adminConfig.leaderboardLocked = true;
        state.adminConfig.leaderboardLockedBy = teacher ? teacher.name : 'Teacher';
        state.adminConfig.leaderboardLockedAt = new Date().toLocaleString('en-GB', {
          day: '2-digit',
          month: 'short',
          hour: '2-digit',
          minute: '2-digit'
        });
        state.adminConfig.frozenLeaderboard = buildRankedLeaderboardSnapshot();
      } else {
        state.adminConfig.leaderboardLocked = false;
        state.adminConfig.leaderboardLockedBy = '';
        state.adminConfig.leaderboardLockedAt = '';
        state.adminConfig.frozenLeaderboard = null;
      }
      saveAdminConfig();
      if (state.cloudEnabled) {
        await sendAdminCloudAction('saveConfig', { adminConfig: state.adminConfig });
      }
      applyLeaderboardLockState();
      renderHomeCheckpointCard();
      renderLeaderboardView();
      renderAdminView();
    });
  }

  if (el.quizLockGoBoardBtn) {
    el.quizLockGoBoardBtn.addEventListener('click', () => switchView('leaderboard'));
  }
  if (el.quizLockGoResultsBtn) {
    el.quizLockGoResultsBtn.addEventListener('click', () => switchView('results'));
  }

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

  // Bilingual ID | EN Toggle Listeners
  if (el.langIdBtn) {
    el.langIdBtn.addEventListener('click', () => switchLanguage('id'));
  }
  if (el.langEnBtn) {
    el.langEnBtn.addEventListener('click', () => switchLanguage('en'));
  }

  // Initialize
  loadStateFromStorage();
  applyStaticTranslations();
  renderSchoolSwitchers();
  renderSelectedStudentSession();
  renderStudentDropdown('');
  renderGlossary();
  renderTopicPills();
  updateStatsHeader();
  syncPublicStateFromCloud('');
})();

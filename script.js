const STORAGE_KEY = 'cbse_10_board98_data_v1';

const DEFAULT_SYLLABUS = {
  "Maths": [
    { id: "m1", title: "Real Numbers", book: "NCERT Maths" },
    { id: "m2", title: "Polynomials", book: "NCERT Maths" },
    { id: "m3", title: "Pair of Linear Equations in Two Variables", book: "NCERT Maths" },
    { id: "m4", title: "Quadratic Equations", book: "NCERT Maths" },
    { id: "m5", title: "Arithmetic Progressions", book: "NCERT Maths" },
    { id: "m6", title: "Triangles", book: "NCERT Maths" },
    { id: "m7", title: "Coordinate Geometry", book: "NCERT Maths" },
    { id: "m8", title: "Introduction to Trigonometry", book: "NCERT Maths" },
    { id: "m9", title: "Some Applications of Trigonometry", book: "NCERT Maths" },
    { id: "m10", title: "Circles", book: "NCERT Maths" },
    { id: "m11", title: "Areas Related to Circles", book: "NCERT Maths" },
    { id: "m12", title: "Surface Areas and Volumes", book: "NCERT Maths" },
    { id: "m13", title: "Statistics", book: "NCERT Maths" },
    { id: "m14", title: "Probability", book: "NCERT Maths" }
  ],
  "Science": [
    { id: "s1", title: "Chemical Reactions and Equations", book: "Chemistry" },
    { id: "s2", title: "Acids, Bases and Salts", book: "Chemistry" },
    { id: "s3", title: "Metals and Non-metals", book: "Chemistry" },
    { id: "s4", title: "Carbon and its Compounds", book: "Chemistry" },
    { id: "s5", title: "Life Processes", book: "Biology" },
    { id: "s6", title: "Control and Coordination", book: "Biology" },
    { id: "s7", title: "How do Organisms Reproduce?", book: "Biology" },
    { id: "s8", title: "Heredity", book: "Biology" },
    { id: "s9", title: "Light – Reflection and Refraction", book: "Physics" },
    { id: "s10", title: "The Human Eye and the Colourful World", book: "Physics" },
    { id: "s11", title: "Electricity", book: "Physics" },
    { id: "s12", title: "Magnetic Effects of Electric Current", book: "Physics" },
    { id: "s13", title: "Our Environment", book: "Biology / EVS" }
  ],
  "SST": [
    { id: "ss1", title: "The Rise of Nationalism in Europe", book: "History" },
    { id: "ss2", title: "Nationalism in India", book: "History" },
    { id: "ss3", title: "The Making of a Global World", book: "History" },
    { id: "ss4", title: "Print Culture and the Modern World", book: "History" },
    { id: "ss5", title: "Resources and Development", book: "Geography" },
    { id: "ss6", title: "Forest and Wildlife Resources", book: "Geography" },
    { id: "ss7", title: "Water Resources", book: "Geography" },
    { id: "ss8", title: "Agriculture", book: "Geography" },
    { id: "ss9", title: "Minerals and Energy Resources", book: "Geography" },
    { id: "ss10", title: "Manufacturing Industries", book: "Geography" },
    { id: "ss11", title: "Lifelines of National Economy (Map Work)", book: "Geography" },
    { id: "ss12", title: "Power Sharing", book: "Civics" },
    { id: "ss13", title: "Federalism", book: "Civics" },
    { id: "ss14", title: "Gender, Religion and Caste", book: "Civics" },
    { id: "ss15", title: "Political Parties", book: "Civics" },
    { id: "ss16", title: "Outcomes of Democracy", book: "Civics" },
    { id: "ss17", title: "Development", book: "Economics" },
    { id: "ss18", title: "Sectors of the Indian Economy", book: "Economics" },
    { id: "ss19", title: "Money and Credit", book: "Economics" },
    { id: "ss20", title: "Globalisation and the Indian Economy", book: "Economics" }
  ],
  "English": [
    { id: "e1", title: "A Letter to God + Dust of Snow / Fire and Ice", book: "First Flight" },
    { id: "e2", title: "Nelson Mandela + A Tiger in the Zoo", book: "First Flight" },
    { id: "e3", title: "Two Stories about Flying + Wild Animals / Ball Poem", book: "First Flight" },
    { id: "e4", title: "From the Diary of Anne Frank + Amanda!", book: "First Flight" },
    { id: "e5", title: "Glimpses of India + The Trees", book: "First Flight" },
    { id: "e6", title: "Mijbil the Otter + Fog", book: "First Flight" },
    { id: "e7", title: "Madam Rides the Bus + Custard the Dragon", book: "First Flight" },
    { id: "e8", title: "The Sermon at Benares + For Anne Gregory", book: "First Flight" },
    { id: "e9", title: "The Proposal", book: "First Flight" },
    { id: "e10", title: "A Triumph of Surgery", book: "Footprints Without Feet" },
    { id: "e11", title: "The Thief's Story", book: "Footprints Without Feet" },
    { id: "e12", title: "The Midnight Visitor", book: "Footprints Without Feet" },
    { id: "e13", title: "A Question of Trust", book: "Footprints Without Feet" },
    { id: "e14", title: "Footprints without Feet", book: "Footprints Without Feet" },
    { id: "e15", title: "The Making of a Scientist", book: "Footprints Without Feet" },
    { id: "e16", title: "The Necklace", book: "Footprints Without Feet" },
    { id: "e17", title: "Bholi", book: "Footprints Without Feet" },
    { id: "e18", title: "The Book That Saved the Earth", book: "Footprints Without Feet" },
    { id: "e19", title: "Grammar & Writing (Letters, Analytical Para)", book: "Language & Grammar" }
  ],
  "Hindi": [
    { id: "h1", title: "साखी (कबीर)", book: "स्पर्श भाग 2 (पद्य)" },
    { id: "h2", title: "पद (मीरा)", book: "स्पर्श भाग 2 (पद्य)" },
    { id: "h3", title: "मनुष्यता", book: "स्पर्श भाग 2 (पद्य)" },
    { id: "h4", title: "पर्वत प्रदेश में पावस", book: "स्पर्श भाग 2 (पद्य)" },
    { id: "h5", title: "तोप", book: "स्पर्श भाग 2 (पद्य)" },
    { id: "h6", title: "कर चले हम फ़िदा", book: "स्पर्श भाग 2 (पद्य)" },
    { id: "h7", title: "आत्मत्राण", book: "स्पर्श भाग 2 (पद्य)" },
    { id: "h8", title: "बड़े भाई साहब", book: "स्पर्श भाग 2 (गद्य)" },
    { id: "h9", title: "डायरी का एक पन्ना", book: "स्पर्श भाग 2 (गद्य)" },
    { id: "h10", title: "तताँरा-वामीरो कथा", book: "स्पर्श भाग 2 (गद्य)" },
    { id: "h11", title: "तीसरी कसम के शिल्पकार शैलेन्द्र", book: "स्पर्श भाग 2 (गद्य)" },
    { id: "h12", title: "अब कहाँ दूसरे के दुख से दुखी होने वाले", book: "स्पर्श भाग 2 (गद्य)" },
    { id: "h13", title: "पतझर में टूटी पत्तियाँ", book: "स्पर्श भाग 2 (गद्य)" },
    { id: "h14", title: "कारतूस", book: "स्पर्श भाग 2 (गद्य)" },
    { id: "h15", title: "हरिहर काका", book: "संचयन भाग 2" },
    { id: "h16", title: "सपनों के-से दिन", book: "संचयन भाग 2" },
    { id: "h17", title: "टोपी शुक्ला", book: "संचयन भाग 2" },
    { id: "h18", title: "व्याकरण एवं लेखन (पदबंध, वाक्य, समास, मुहावरे)", book: "व्याकरण (Course B)" }
  ],
  "IT": [
    { id: "it1", title: "Communication Skills – II", book: "Employability Skills" },
    { id: "it2", title: "Self-Management Skills – II", book: "Employability Skills" },
    { id: "it3", title: "ICT Skills – II", book: "Employability Skills" },
    { id: "it4", title: "Entrepreneurial Skills – II", book: "Employability Skills" },
    { id: "it5", title: "Green Skills – II", book: "Employability Skills" },
    { id: "it6", title: "Unit 1: Digital Documentation (Advanced)", book: "Subject-Specific (402)" },
    { id: "it7", title: "Unit 2: Electronic Spreadsheet (Advanced)", book: "Subject-Specific (402)" },
    { id: "it8", title: "Unit 3: Database Management System", book: "Subject-Specific (402)" },
    { id: "it9", title: "Unit 4: Managing Health and Safety", book: "Subject-Specific (402)" }
  ]
};

const QUOTES = [
  "Consistency beats intensity when your target is 98%+.",
  "Aaj ka ek ghanta kal ke board paper ke 5 marks bacha sakta hai.",
  "NCERT line-by-line + PYQs = Board Exam domination.",
  "Sapna 98%+ ka hai toh mehnat bhi topper wali honi chahiye.",
  "Focus on understanding concepts, marks will follow automatically."
];

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function defaultState() {
  return {
    progress: {}, // { chId: { learn: bool, ncert: bool, pyq: bool, rev: bool } }
    goals: [],    // { id, date, text, subject, priority, done }
    mocks: [],    // { id, subject, scored, total, note, date }
    focusMinutes: {}, // { "YYYY-MM-DD": number }
    streak: { count: 0, lastDate: "" },
    examDate: "2027-02-17"
  };
}

let state = loadState();
let activeSubject = "Maths";
let timerInterval = null;
let timerSeconds = 25 * 60;
let timerRunning = false;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    return Object.assign(defaultState(), JSON.parse(raw));
  } catch (e) {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

function updateStreakOnActivity() {
  const today = todayStr();
  if (state.streak.lastDate === today) return;
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  if (state.streak.lastDate === yesterday) {
    state.streak.count += 1;
  } else {
    state.streak.count = 1;
  }
  state.streak.lastDate = today;
}

function getChapterScore(id) {
  const p = state.progress[id];
  if (!p) return 0;
  let s = 0;
  if (p.learn) s++;
  if (p.ncert) s++;
  if (p.pyq) s++;
  if (p.rev) s++;
  return s; // 0..4
}

function calcSubjectPct(subject) {
  const list = DEFAULT_SYLLABUS[subject] || [];
  if (!list.length) return { pct: 0, done: 0, total: 0 };
  let totalSteps = list.length * 4;
  let doneSteps = 0;
  let mastered = 0;
  list.forEach((ch) => {
    const sc = getChapterScore(ch.id);
    doneSteps += sc;
    if (sc === 4) mastered++;
  });
  return {
    pct: Math.round((doneSteps / totalSteps) * 100),
    done: mastered,
    total: list.length
  };
}

function calcOverall() {
  let totalSteps = 0, doneSteps = 0, mastered = 0, totalCh = 0;
  Object.keys(DEFAULT_SYLLABUS).forEach((sub) => {
    const list = DEFAULT_SYLLABUS[sub];
    totalCh += list.length;
    totalSteps += list.length * 4;
    list.forEach((ch) => {
      const sc = getChapterScore(ch.id);
      doneSteps += sc;
      if (sc === 4) mastered++;
    });
  });
  return {
    pct: totalSteps ? Math.round((doneSteps / totalSteps) * 100) : 0,
    done: mastered,
    total: totalCh
  };
}

function renderCountdown() {
  const target = new Date(state.examDate + "T00:00:00");
  const now = new Date();
  const diff = Math.ceil((target - now) / 86400000);
  document.getElementById('cdDays').textContent = diff >= 0 ? diff : 0;
  document.getElementById('examDateInput').value = state.examDate;
}

function renderDashboard() {
  const ov = calcOverall();
  document.getElementById('overallPct').textContent = ov.pct + "%";
  document.getElementById('overallMeta').textContent = `${ov.done} / ${ov.total} chapters mastered`;
  document.getElementById('overallBar').style.width = ov.pct + "%";
  document.getElementById('overallRing').style.background = `conic-gradient(#38bdf8 ${ov.pct}%, #263554 ${ov.pct}%)`;
  document.getElementById('streakNum').textContent = state.streak.count;

  const todayGoals = state.goals.filter((g) => g.date === todayStr());
  const doneGoals = todayGoals.filter((g) => g.done).length;
  document.getElementById('dashGoalStat').textContent = `${doneGoals}/${todayGoals.length}`;

  const mins = state.focusMinutes[todayStr()] || 0;
  document.getElementById('dashTimeStat').textContent = mins >= 60 ? `${(mins/60).toFixed(1)}h` : `${mins}m`;
  document.getElementById('focusTotalLabel').textContent = `${mins} minutes`;

  if (state.mocks.length) {
    const avg = state.mocks.reduce((acc, m) => acc + (m.scored / m.total) * 100, 0) / state.mocks.length;
    document.getElementById('dashMockStat').textContent = Math.round(avg) + "%";
  } else {
    document.getElementById('dashMockStat').textContent = "--%";
  }

  const wrap = document.getElementById('subjectOverviewList');
  wrap.innerHTML = "";
  Object.keys(DEFAULT_SYLLABUS).forEach((sub) => {
    const st = calcSubjectPct(sub);
    const div = document.createElement('div');
    div.className = 'subject-mini-item';
    div.innerHTML = `
      <div class="subject-mini-top">
        <span>${sub}</span>
        <span>${st.pct}% (${st.done}/${st.total})</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width:${st.pct}%"></div>
      </div>
    `;
    div.onclick = () => {
      activeSubject = sub;
      switchTab('syllabus');
    };
    wrap.appendChild(div);
  });

  const qIdx = new Date().getDate() % QUOTES.length;
  document.getElementById('dailyQuote').textContent = `"${QUOTES[qIdx]}"`;
}

function renderSyllabus() {
  const pills = document.getElementById('subjectPills');
  pills.innerHTML = "";
  Object.keys(DEFAULT_SYLLABUS).forEach((sub) => {
    const btn = document.createElement('button');
    btn.className = 'pill-btn' + (sub === activeSubject ? ' active' : '');
    btn.textContent = sub;
    btn.onclick = () => {
      activeSubject = sub;
      renderSyllabus();
    };
    pills.appendChild(btn);
  });

  const st = calcSubjectPct(activeSubject);
  document.getElementById('activeSubjectTitle').textContent = activeSubject;
  document.getElementById('activeSubjectPct').textContent = st.pct + "%";
  document.getElementById('activeSubjectBar').style.width = st.pct + "%";

  const q = document.getElementById('chapterSearch').value.trim().toLowerCase();
  const list = document.getElementById('chapterList');
  list.innerHTML = "";

  DEFAULT_SYLLABUS[activeSubject].forEach((ch) => {
    if (q && !ch.title.toLowerCase().includes(q) && !ch.book.toLowerCase().includes(q)) return;
    const p = state.progress[ch.id] || {};
    const score = getChapterScore(ch.id);
    const card = document.createElement('div');
    card.className = 'chapter-card' + (score === 4 ? ' done' : '');
    card.innerHTML = `
      <div class="ch-top">
        <div>
          <div class="ch-title">${ch.title}</div>
          <div class="ch-book">${ch.book}</div>
        </div>
        <span class="badge-pct">${score * 25}%</span>
      </div>
      <div class="ch-steps">
        <button class="step-chip ${p.learn ? 'checked' : ''}" data-step="learn">Learn</button>
        <button class="step-chip ${p.ncert ? 'checked' : ''}" data-step="ncert">NCERT</button>
        <button class="step-chip ${p.pyq ? 'checked' : ''}" data-step="pyq">PYQs</button>
        <button class="step-chip ${p.rev ? 'checked' : ''}" data-step="rev">Rev</button>
      </div>
    `;
    card.querySelectorAll('.step-chip').forEach((chip) => {
      chip.onclick = () => {
        const key = chip.dataset.step;
        if (!state.progress[ch.id]) state.progress[ch.id] = {};
        state.progress[ch.id][key] = !state.progress[ch.id][key];
        updateStreakOnActivity();
        saveState();
        renderSyllabus();
        renderDashboard();
      };
    });
    list.appendChild(card);
  });
}

function renderGoals() {
  document.getElementById('todayDateLabel').textContent = new Date().toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short'
  });
  const list = document.getElementById('goalsList');
  list.innerHTML = "";
  const todayGoals = state.goals.filter((g) => g.date === todayStr());
  const doneCount = todayGoals.filter((g) => g.done).length;
  const pct = todayGoals.length ? Math.round((doneCount / todayGoals.length) * 100) : 0;

  document.getElementById('goalsPctBadge').textContent = pct + "%";
  document.getElementById('goalsBar').style.width = pct + "%";

  if (!todayGoals.length) {
    list.innerHTML = `<p class="muted-p" style="text-align:center;margin:10px 0;">Aaj ka koi goal set nahi hai. Upar se apna target add karo!</p>`;
    return;
  }

  todayGoals.forEach((g) => {
    const row = document.createElement('div');
    row.className = 'goal-item' + (g.done ? ' done' : '');
    row.innerHTML = `
      <input type="checkbox" class="goal-check" ${g.done ? 'checked' : ''} />
      <div class="goal-body">
        <div class="goal-text">${g.text}</div>
        <div class="goal-tags">${g.subject} • ${g.priority}</div>
      </div>
      <button class="del-btn" title="Delete">✕</button>
    `;
    row.querySelector('.goal-check').onchange = () => {
      g.done = !g.done;
      if (g.done) updateStreakOnActivity();
      saveState();
      renderGoals();
      renderDashboard();
    };
    row.querySelector('.del-btn').onclick = () => {
      state.goals = state.goals.filter((x) => x.id !== g.id);
      saveState();
      renderGoals();
      renderDashboard();
    };
    list.appendChild(row);
  });
}

function renderMocks() {
  const list = document.getElementById('mockList');
  list.innerHTML = "";
  if (!state.mocks.length) {
    list.innerHTML = `<p class="muted-p" style="text-align:center;">Abhi koi mock test score add nahi kiya gaya.</p>`;
    return;
  }
  [...state.mocks].reverse().forEach((m) => {
    const pct = Math.round((m.scored / m.total) * 100);
    const div = document.createElement('div');
    div.className = 'mock-item';
    div.innerHTML = `
      <div>
        <div class="goal-text">${m.subject} • ${m.note || 'Test'}</div>
        <div class="goal-tags">${m.date}</div>
      </div>
      <div style="display:flex;align-items:center;gap:10px;">
        <span class="mock-score">${m.scored}/${m.total} (${pct}%)</span>
        <button class="del-btn">✕</button>
      </div>
    `;
    div.querySelector('.del-btn').onclick = () => {
      state.mocks = state.mocks.filter((x) => x.id !== m.id);
      saveState();
      renderMocks();
      renderDashboard();
    };
    list.appendChild(div);
  });
}

function switchTab(tabId) {
  document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
  document.getElementById('tab-' + tabId).classList.add('active');
  document.querySelectorAll('.nav-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.tab === tabId);
  });
  if (tabId === 'syllabus') renderSyllabus();
  if (tabId === 'dashboard') renderDashboard();
  if (tabId === 'goals') renderGoals();
  if (tabId === 'focus') renderMocks();
}

function updateTimerUI() {
  const m = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
  const s = String(timerSeconds % 60).padStart(2, '0');
  document.getElementById('timerDisplay').textContent = `${m}:${s}`;
}

// Event bindings
document.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.onclick = () => switchTab(btn.dataset.tab);
});

document.getElementById('chapterSearch').oninput = renderSyllabus;

document.getElementById('addGoalBtn').onclick = () => {
  const text = document.getElementById('goalInput').value.trim();
  if (!text) return showToast('Goal likho pehle!');
  state.goals.push({
    id: Date.now().toString(),
    date: todayStr(),
    text,
    subject: document.getElementById('goalSubject').value,
    priority: document.getElementById('goalPriority').value,
    done: false
  });
  document.getElementById('goalInput').value = '';
  saveState();
  renderGoals();
  renderDashboard();
  showToast('Goal added! 🎯');
};

document.getElementById('addMockBtn').onclick = () => {
  const scored = Number(document.getElementById('mockScored').value);
  const total = Number(document.getElementById('mockTotal').value);
  if (!total || isNaN(scored) || scored < 0 || scored > total) {
    return showToast('Sahi marks enter karo!');
  }
  state.mocks.push({
    id: Date.now().toString(),
    subject: document.getElementById('mockSubject').value,
    scored,
    total,
    note: document.getElementById('mockNote').value.trim(),
    date: todayStr()
  });
  document.getElementById('mockScored').value = '';
  document.getElementById('mockNote').value = '';
  saveState();
  renderMocks();
  renderDashboard();
  showToast('Score saved! 📊');
};

document.getElementById('timerMode').onchange = (e) => {
  if (timerRunning) return;
  timerSeconds = Number(e.target.value) * 60;
  updateTimerUI();
};

document.getElementById('timerStartBtn').onclick = () => {
  if (timerRunning) return;
  timerRunning = true;
  timerInterval = setInterval(() => {
    if (timerSeconds <= 0) {
      clearInterval(timerInterval);
      timerRunning = false;
      const logged = Number(document.getElementById('timerMode').value);
      const t = todayStr();
      state.focusMinutes[t] = (state.focusMinutes[t] || 0) + logged;
      updateStreakOnActivity();
      saveState();
      renderDashboard();
      timerSeconds = logged * 60;
      updateTimerUI();
      showToast(`Session complete! +${logged} min logged 🔥`);
      return;
    }
    timerSeconds -= 1;
    updateTimerUI();
  }, 1000);
};

document.getElementById('timerPauseBtn').onclick = () => {
  clearInterval(timerInterval);
  timerRunning = false;
};

document.getElementById('timerResetBtn').onclick = () => {
  clearInterval(timerInterval);
  timerRunning = false;
  timerSeconds = Number(document.getElementById('timerMode').value) * 60;
  updateTimerUI();
};

document.getElementById('saveDateBtn').onclick = () => {
  const d = document.getElementById('examDateInput').value;
  if (!d) return;
  state.examDate = d;
  saveState();
  renderCountdown();
  showToast('Exam date updated!');
};

document.getElementById('exportJsonBtn').onclick = () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `board98_backup_${todayStr()}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  showToast('Backup downloaded! 💾');
};

document.getElementById('importJsonInput').onchange = (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      state = Object.assign(defaultState(), data);
      saveState();
      renderCountdown();
      renderDashboard();
      renderSyllabus();
      renderGoals();
      renderMocks();
      showToast('Backup restored! ✅');
    } catch (err) {
      showToast('Invalid JSON file!');
    }
  };
  reader.readAsText(file);
};

document.getElementById('resetAllBtn').onclick = () => {
  if (!confirm('Pakka saara data reset karna hai?')) return;
  state = defaultState();
  saveState();
  renderCountdown();
  renderDashboard();
  renderSyllabus();
  renderGoals();
  renderMocks();
  showToast('All data reset.');
};

// Register Service Worker for offline use
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

// Init
renderCountdown();
renderDashboard();
renderSyllabus();
renderGoals();
renderMocks();
updateTimerUI();

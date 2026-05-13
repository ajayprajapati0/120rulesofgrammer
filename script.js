/* ============================================
   GRAMMARPR0 — script.js
   Complete Interactive Logic
   ============================================ */

'use strict';

// ============================================
// STORAGE HELPERS
// ============================================
const Store = {
  get: (key, fallback = null) => {
    try { const v = localStorage.getItem(key); return v !== null ? JSON.parse(v) : fallback; }
    catch { return fallback; }
  },
  set: (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} },
  remove: (key) => { try { localStorage.removeItem(key); } catch {} }
};

// ============================================
// PROGRESS STATE
// ============================================
const Progress = {
  // Structure: { ruleId: { correct: n, wrong: n, completed: bool, quizIdx: n } }
  data: Store.get('gp_progress', {}),
  favorites: Store.get('gp_favorites', []),
  xp: Store.get('gp_xp', 0),
  streak: Store.get('gp_streak', 0),
  lastDate: Store.get('gp_lastDate', null),

  save() {
    Store.set('gp_progress', this.data);
    Store.set('gp_favorites', this.favorites);
    Store.set('gp_xp', this.xp);
    Store.set('gp_streak', this.streak);
    Store.set('gp_lastDate', this.lastDate);
  },

  getRule(id) {
    if (!this.data[id]) this.data[id] = { correct: 0, wrong: 0, completed: false, quizIdx: 0 };
    return this.data[id];
  },

  recordAnswer(ruleId, isCorrect) {
    const r = this.getRule(ruleId);
    if (isCorrect) { r.correct++; this.xp += 10; }
    else { r.wrong++; }
    this.save();
  },

  markCompleted(ruleId) {
    const r = this.getRule(ruleId);
    if (!r.completed) { r.completed = true; this.xp += 20; this.save(); }
  },

  toggleFavorite(id) {
    const idx = this.favorites.indexOf(id);
    if (idx === -1) this.favorites.push(id);
    else this.favorites.splice(idx, 1);
    this.save();
    return idx === -1;
  },

  isFavorite(id) { return this.favorites.includes(id); },

  totalCompleted() { return Object.values(this.data).filter(r => r.completed).length; },

  totalCorrect() { return Object.values(this.data).reduce((s, r) => s + r.correct, 0); },

  totalWrong() { return Object.values(this.data).reduce((s, r) => s + r.wrong, 0); },

  accuracy() {
    const c = this.totalCorrect(), w = this.totalWrong();
    const total = c + w;
    return total === 0 ? 0 : Math.round((c / total) * 100);
  },

  weakRules(limit = 10) {
    return Object.entries(this.data)
      .filter(([, r]) => r.wrong > 0)
      .sort(([, a], [, b]) => b.wrong - a.wrong)
      .slice(0, limit)
      .map(([id]) => parseInt(id));
  },

  checkStreak() {
    const today = new Date().toDateString();
    if (this.lastDate === today) return;
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    if (this.lastDate === yesterday) { this.streak++; }
    else if (this.lastDate !== today) { this.streak = 1; }
    this.lastDate = today;
    this.save();
  },

  reset() {
    this.data = {}; this.favorites = []; this.xp = 0;
    this.streak = 0; this.lastDate = null;
    Store.remove('gp_progress'); Store.remove('gp_favorites');
    Store.remove('gp_xp'); Store.remove('gp_streak'); Store.remove('gp_lastDate');
  }
};

// ============================================
// SANITIZED RULES (fix data.js structural quirk)
// ============================================
function buildRules() {
  // The data.js has a nested quirk: rules 6–120 are inside rule 5's quiz array.
  // We'll flatten everything into a clean array.
  const clean = [];
  function processItem(item) {
    if (!item || typeof item !== 'object') return;
    if (item.id && item.title && item.explanation) {
      // Collect only valid quiz items (objects with question/options/answer)
      const validQuiz = (item.quiz || []).filter(q =>
        q && q.question && Array.isArray(q.options) && typeof q.answer === 'number'
      );
      clean.push({ id: item.id, title: item.title, explanation: item.explanation, quiz: validQuiz });
      // Also recurse into quiz items that might be rule objects (the nested quirk)
      (item.quiz || []).forEach(q => {
        if (q && q.id && q.title) processItem(q);
      });
    }
  }
  (typeof rules !== 'undefined' ? rules : []).forEach(processItem);
  // Deduplicate by id, preserve order
  const seen = new Set();
  return clean.filter(r => { if (seen.has(r.id)) return false; seen.add(r.id); return true; })
    .sort((a, b) => a.id - b.id);
}

const RULES = buildRules();
const RULE_MAP = Object.fromEntries(RULES.map(r => [r.id, r]));

// ============================================
// MOTIVATIONAL MESSAGES
// ============================================
const MOTIVATIONAL = [
  { emoji: '🚀', text: 'Keep going! Every rule mastered brings you closer to fluency.' },
  { emoji: '🔥', text: "You're on fire! Don't break your streak." },
  { emoji: '🎯', text: 'Accuracy is key. Focus and nail those tricky rules!' },
  { emoji: '💡', text: 'Pro tip: Revise weak rules daily for lasting retention.' },
  { emoji: '⚡', text: 'Speed + accuracy = unstoppable grammar skills.' },
  { emoji: '🏆', text: "Champions practice daily. You're already on the path!" },
  { emoji: '📚', text: 'Each quiz answered is a step toward mastery.' },
  { emoji: '🌟', text: 'Consistency beats intensity. Show up every day!' },
];

// ============================================
// CONFETTI
// ============================================
const Confetti = (() => {
  const canvas = document.getElementById('confettiCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [], animId = null;
  const colors = ['#e84b1e','#f5a623','#22c55e','#3b82f6','#8b5cf6','#ec4899'];

  function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  window.addEventListener('resize', resize); resize();

  function spawn(n = 120) {
    particles = Array.from({ length: n }, () => ({
      x: Math.random() * canvas.width,
      y: -10,
      r: 4 + Math.random() * 6,
      d: 1 + Math.random() * 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      tilt: Math.random() * 10 - 5,
      tiltSpeed: 0.1 + Math.random() * 0.2,
      angle: 0
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 0.6);
      ctx.restore();
    });
  }

  function update() {
    particles.forEach(p => {
      p.y += p.d; p.x += Math.sin(p.angle) * 1.5;
      p.angle += p.tiltSpeed; p.tilt += p.tiltSpeed;
    });
    particles = particles.filter(p => p.y < canvas.height + 20);
  }

  function loop() {
    draw(); update();
    if (particles.length > 0) animId = requestAnimationFrame(loop);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  return {
    fire() {
      if (animId) cancelAnimationFrame(animId);
      spawn(); loop();
      setTimeout(() => { particles = []; }, 3000);
    }
  };
})();

// ============================================
// TOAST
// ============================================
let toastTimer;
function showToast(msg, duration = 2800) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  requestAnimationFrame(() => t.classList.add('show'));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    t.classList.remove('show');
    setTimeout(() => t.classList.add('hidden'), 300);
  }, duration);
}

// ============================================
// THEME
// ============================================
const Theme = {
  init() {
    const saved = Store.get('gp_theme', 'light');
    this.apply(saved);
    const toggle = document.getElementById('darkModeToggle');
    if (toggle) { toggle.checked = saved === 'dark'; toggle.addEventListener('change', () => this.toggle()); }
    document.getElementById('themeToggle').addEventListener('click', () => this.toggle());
  },
  apply(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    Store.set('gp_theme', theme);
    const toggle = document.getElementById('darkModeToggle');
    if (toggle) toggle.checked = theme === 'dark';
  },
  toggle() {
    const current = document.documentElement.getAttribute('data-theme');
    this.apply(current === 'dark' ? 'light' : 'dark');
  }
};

// ============================================
// QUIZ RENDERER (reusable)
// ============================================
function renderQuizQuestion(rule, qIdx, container, opts = {}) {
  /*
    opts: {
      onAnswer(isCorrect, selectedIdx),
      onNext(),
      showNext: bool,
      showAI: bool,
      liveScore: { correct, total } | null
    }
  */
  const q = rule.quiz[qIdx];
  if (!q) return;

  const labels = ['A', 'B', 'C', 'D'];
  container.innerHTML = '';

  if (opts.liveScore) {
    const ls = document.createElement('div');
    ls.className = 'quiz-live-score';
    ls.innerHTML = `Question ${qIdx + 1} of ${rule.quiz.length} &nbsp;|&nbsp; Score: <strong>${opts.liveScore.correct}/${opts.liveScore.total}</strong>`;
    container.appendChild(ls);
  }

  const qEl = document.createElement('div');
  qEl.className = 'quiz-question';
  qEl.textContent = q.question;
  container.appendChild(qEl);

  const optsEl = document.createElement('div');
  optsEl.className = 'quiz-options';

  const btns = q.options.map((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-opt';
    btn.innerHTML = `<span class="opt-label">${labels[i]}</span> ${escHtml(opt)}`;
    btn.addEventListener('click', () => handleAnswer(i));
    optsEl.appendChild(btn);
    return btn;
  });
  container.appendChild(optsEl);

  const feedbackEl = document.createElement('div');
  feedbackEl.className = 'quiz-feedback hidden';
  container.appendChild(feedbackEl);

  const navEl = document.createElement('div');
  navEl.className = 'quiz-nav hidden';
  container.appendChild(navEl);

  let answered = false;

  function handleAnswer(selectedIdx) {
    if (answered) return;
    answered = true;
    const correct = selectedIdx === q.answer;

    btns.forEach((btn, i) => {
      btn.disabled = true;
      if (i === q.answer) btn.classList.add('correct');
      else if (i === selectedIdx && !correct) btn.classList.add('wrong');
    });

    feedbackEl.classList.remove('hidden');
    feedbackEl.className = `quiz-feedback ${correct ? 'correct' : 'wrong'}`;
    feedbackEl.textContent = correct
      ? '✓ Correct! Well done.'
      : `✗ Wrong. Correct answer: "${q.options[q.answer]}"`;

    if (opts.onAnswer) opts.onAnswer(correct, selectedIdx);

    navEl.classList.remove('hidden');
    if (opts.showNext !== false) {
      const nextBtn = document.createElement('button');
      nextBtn.className = 'btn-primary';
      nextBtn.textContent = qIdx < rule.quiz.length - 1 ? 'Next Question →' : 'Finish Rule ✓';
      nextBtn.addEventListener('click', () => { if (opts.onNext) opts.onNext(); });
      navEl.appendChild(nextBtn);
    }
    if (opts.showAI) {
      const aiBtn = document.createElement('button');
      aiBtn.className = 'btn-ai';
      aiBtn.innerHTML = '🤖 Explain More';
      aiBtn.addEventListener('click', () => openAIModal(rule));
      navEl.appendChild(aiBtn);
    }
  }

  // Keyboard: 1-4
  function keyHandler(e) {
    const map = { '1': 0, '2': 1, '3': 2, '4': 3 };
    if (!answered && map[e.key] !== undefined) {
      const idx = map[e.key];
      if (idx < q.options.length) handleAnswer(idx);
    }
  }
  document.addEventListener('keydown', keyHandler, { once: false });
  // Store cleanup on container removal
  container._keyCleanup = () => document.removeEventListener('keydown', keyHandler);
}

function escHtml(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ============================================
// RULE CARD BUILDER
// ============================================
function buildRuleCard(rule, opts = {}) {
  const prog = Progress.getRule(rule.id);
  const isFav = Progress.isFavorite(rule.id);
  const total = rule.quiz.length;
  const answered = prog.correct + prog.wrong;
  const isWeak = prog.wrong > 1 && prog.correct < prog.wrong;

  const card = document.createElement('div');
  card.className = `rule-card${prog.completed ? ' completed' : ''}`;
  card.dataset.ruleId = rule.id;

  card.innerHTML = `
    <div class="rc-header">
      <span class="rc-badge">Rule #${rule.id}</span>
      <div class="rc-actions">
        <button class="rc-fav-btn${isFav ? ' active' : ''}" title="Bookmark" data-fav="${rule.id}">
          ${isFav ? '⭐' : '☆'}
        </button>
        ${prog.completed ? '<span class="rc-status">✅</span>' : ''}
      </div>
    </div>
    <div class="rc-title">${escHtml(rule.title)}</div>
    <div class="rc-explanation">${escHtml(rule.explanation.substring(0, 100))}${rule.explanation.length > 100 ? '…' : ''}</div>
    <div class="rc-footer">
      <span class="rc-quiz-count">${total} Quiz${total !== 1 ? 'zes' : ''}</span>
      ${answered > 0 ? `<span class="rc-score ${prog.correct >= prog.wrong ? 'green' : 'red'}">${prog.correct}✓ ${prog.wrong}✗</span>` : ''}
      <button class="rc-open-btn" data-open="${rule.id}">Study →</button>
    </div>
  `;

  // Fav button
  card.querySelector('.rc-fav-btn').addEventListener('click', e => {
    e.stopPropagation();
    const added = Progress.toggleFavorite(rule.id);
    const btn = e.currentTarget;
    btn.textContent = added ? '⭐' : '☆';
    btn.classList.toggle('active', added);
    showToast(added ? '⭐ Added to favorites' : 'Removed from favorites');
    if (opts.onFavChange) opts.onFavChange();
  });

  // Open button & card click
  const openHandler = () => openRuleModal(rule);
  card.querySelector('.rc-open-btn').addEventListener('click', e => { e.stopPropagation(); openHandler(); });
  card.addEventListener('click', openHandler);

  return card;
}

// ============================================
// RULE MODAL
// ============================================
let currentModalRule = null;
let currentQuizIdx = 0;

function openRuleModal(rule) {
  currentModalRule = rule;
  currentQuizIdx = Progress.getRule(rule.id).quizIdx || 0;
  if (currentQuizIdx >= rule.quiz.length) currentQuizIdx = 0;

  const modal = document.getElementById('ruleModal');
  const content = document.getElementById('modalContent');
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  renderModalContent(rule, currentQuizIdx);
}

function renderModalContent(rule, qIdx) {
  const content = document.getElementById('modalContent');
  const prog = Progress.getRule(rule.id);

  content.innerHTML = `
    <div class="modal-rule-header">
      <div class="modal-rule-num">Rule #${rule.id}</div>
      <h2 class="modal-rule-title">${escHtml(rule.title)}</h2>
      <div class="modal-explanation">${escHtml(rule.explanation)}</div>
    </div>
    ${rule.quiz.length > 0 ? `
      <div class="modal-quiz-section">
        <div class="modal-quiz-label">
          Quiz <span>${qIdx + 1} / ${rule.quiz.length}</span>
        </div>
        <div id="modalQuizArea"></div>
      </div>
    ` : '<p style="color:var(--text2);font-size:14px;">No quiz for this rule yet.</p>'}
    <div class="modal-actions">
      <button class="btn-ai" id="modalAIBtn">🤖 Explain More with AI</button>
      <button class="btn-outline" id="modalFavBtn">${Progress.isFavorite(rule.id) ? '⭐ Favorited' : '☆ Favorite'}</button>
    </div>
  `;

  document.getElementById('modalFavBtn').addEventListener('click', () => {
    const added = Progress.toggleFavorite(rule.id);
    document.getElementById('modalFavBtn').textContent = added ? '⭐ Favorited' : '☆ Favorite';
    showToast(added ? '⭐ Bookmarked!' : 'Removed from favorites');
  });

  document.getElementById('modalAIBtn').addEventListener('click', () => openAIModal(rule));

  if (rule.quiz.length > 0) {
    const quizArea = document.getElementById('modalQuizArea');
    renderQuizQuestion(rule, qIdx, quizArea, {
      showNext: true,
      showAI: false,
      onAnswer(isCorrect) {
        Progress.recordAnswer(rule.id, isCorrect);
        prog.quizIdx = qIdx + 1;
        Progress.save();
        updateAllUI();
        if (isCorrect) showToast('🎯 +10 XP!');
      },
      onNext() {
        const nextIdx = qIdx + 1;
        if (nextIdx < rule.quiz.length) {
          currentQuizIdx = nextIdx;
          renderModalContent(rule, nextIdx);
        } else {
          // All quiz done for this rule
          Progress.markCompleted(rule.id);
          updateAllUI();
          showCompletionInModal(rule);
        }
      }
    });
  }
}

function showCompletionInModal(rule) {
  const content = document.getElementById('modalContent');
  content.innerHTML = `
    <div style="text-align:center;padding:30px 10px;">
      <div style="font-size:52px;margin-bottom:16px;">🎉</div>
      <h2 style="font-family:var(--font-head);font-size:22px;font-weight:800;color:var(--text);margin-bottom:8px;">Rule Completed!</h2>
      <p style="color:var(--text2);margin-bottom:20px;">You've mastered <strong>${escHtml(rule.title)}</strong>. +20 XP bonus earned!</p>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
        <button class="btn-primary" id="modalNextRuleBtn">Next Rule →</button>
        <button class="btn-outline" id="modalRetryBtn">↺ Retry Quiz</button>
        <button class="btn-ai" id="modalCompAIBtn">🤖 AI Deep Dive</button>
      </div>
    </div>
  `;
  Confetti.fire();

  document.getElementById('modalRetryBtn').addEventListener('click', () => {
    currentQuizIdx = 0;
    renderModalContent(rule, 0);
  });
  document.getElementById('modalCompAIBtn').addEventListener('click', () => openAIModal(rule));
  document.getElementById('modalNextRuleBtn').addEventListener('click', () => {
    const idx = RULES.findIndex(r => r.id === rule.id);
    const next = RULES[idx + 1];
    if (next) openRuleModal(next);
    else { closeModal(); showToast('🏆 All rules completed!'); }
  });
}

function closeModal() {
  document.getElementById('ruleModal').classList.add('hidden');
  document.body.style.overflow = '';
  if (document.getElementById('modalContent')._keyCleanup) {
    document.getElementById('modalContent')._keyCleanup();
  }
}

document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('ruleModal').addEventListener('click', e => {
  if (e.target === document.getElementById('ruleModal')) closeModal();
});

// ============================================
// AI MODAL
// ============================================
// MULTI-PROVIDER AI
// ============================================

const AI_PROVIDERS = {
  gemini: {
    name: 'Google Gemini',
    placeholder: 'AIzaSy...',
    helpHtml: '🌐 <strong>Google Gemini (Free)</strong> — Get a free key at <a href="https://aistudio.google.com" target="_blank">aistudio.google.com</a> → "Get API Key". No credit card needed.',
    async call(apiKey, prompt) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
      if (!res.ok) { const e = await res.json().catch(() => ({})); throw new Error(e.error?.message || `Error ${res.status}`); }
      const data = await res.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response.';
    }
  },
  groq: {
    name: 'Groq',
    placeholder: 'gsk_...',
    helpHtml: '⚡ <strong>Groq (Free)</strong> — Get a free key at <a href="https://console.groq.com" target="_blank">console.groq.com</a> → API Keys → Create. Runs Llama 3 ultra fast.',
    async call(apiKey, prompt) {
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
        body: JSON.stringify({
          model: 'llama3-8b-8192',
          messages: [{ role: 'user', content: prompt }],
          max_tokens: 1000
        })
      });
      if (!res.ok) { const e = await res.json().catch(() => ({})); throw new Error(e.error?.message || `Error ${res.status}`); }
      const data = await res.json();
      return data.choices?.[0]?.message?.content || 'No response.';
    }
  },
  openai: {
    name: 'OpenAI',
    placeholder: 'sk-...',
    helpHtml: '🧠 <strong>OpenAI (Paid)</strong> — Get a key at <a href="https://platform.openai.com/api-keys" target="_blank">platform.openai.com/api-keys</a>. New accounts get ~$5 free credit.',
    async call(apiKey, prompt) {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [{ role: 'user', content: prompt }],
          max_tokens: 1000
        })
      });
      if (!res.ok) { const e = await res.json().catch(() => ({})); throw new Error(e.error?.message || `Error ${res.status}`); }
      const data = await res.json();
      return data.choices?.[0]?.message?.content || 'No response.';
    }
  },
  anthropic: {
    name: 'Claude (Anthropic)',
    placeholder: 'sk-ant-...',
    helpHtml: '🤖 <strong>Claude / Anthropic (Paid)</strong> — Get a key at <a href="https://console.anthropic.com" target="_blank">console.anthropic.com</a> → API Keys.',
    async call(apiKey, prompt) {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': '2023-06-01' },
        body: JSON.stringify({
          model: 'claude-haiku-4-5-20251001',
          max_tokens: 1000,
          messages: [{ role: 'user', content: prompt }]
        })
      });
      if (!res.ok) { const e = await res.json().catch(() => ({})); throw new Error(e.error?.message || `Error ${res.status}`); }
      const data = await res.json();
      return data.content?.map(c => c.text || '').join('') || 'No response.';
    }
  }
};

async function openAIModal(rule) {
  const provider = Store.get('gp_provider', 'gemini');
  const apiKey = Store.get('gp_apikey_' + provider, '');

  if (!apiKey) {
    showToast(`⚠️ Add your ${AI_PROVIDERS[provider].name} API key in Settings first.`, 3500);
    app.switchView('settings');
    return;
  }

  document.getElementById('aiModalTitle').textContent = rule.title;
  document.getElementById('aiModalContent').innerHTML = `
    <div class="ai-loading">
      <div class="ai-spinner"></div>
      <p>Asking ${AI_PROVIDERS[provider].name}…</p>
    </div>
  `;
  document.getElementById('aiModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  const prompt = `You are an expert English grammar teacher for competitive exams (SSC, UPSC, Banking).

Rule: "${rule.title}"
Explanation: "${rule.explanation}"

Please provide:
1. 🔍 Deeper Explanation (2-3 paragraphs, simple language)
2. 💡 SSC/Competitive Exam Tricks (bullet points)
3. 🧠 Memory Hack (a clever mnemonic or trick)
4. ✍️ 3 Additional Examples (sentences showing correct vs incorrect)
5. ❓ 2 Bonus MCQ Questions with answers

Keep it concise, exam-focused, and beginner-friendly.`;

  try {
    const text = await AI_PROVIDERS[provider].call(apiKey, prompt);
    document.getElementById('aiModalContent').innerHTML =
      `<div style="white-space:pre-wrap;line-height:1.8;">${escHtml(text)}</div>`;
  } catch (err) {
    document.getElementById('aiModalContent').innerHTML = `
      <div style="color:var(--red);padding:16px;">
        <strong>Error:</strong> ${escHtml(err.message)}<br/><br/>
        <small>Check your API key in Settings and try again.</small>
      </div>`;
  }
}

document.getElementById('aiModalClose').addEventListener('click', () => {
  document.getElementById('aiModal').classList.add('hidden');
  document.body.style.overflow = '';
});
document.getElementById('aiModal').addEventListener('click', e => {
  if (e.target === document.getElementById('aiModal')) {
    document.getElementById('aiModal').classList.add('hidden');
    document.body.style.overflow = '';
  }
});

// ============================================
// SEARCH
// ============================================
const Search = {
  init() {
    const input = document.getElementById('searchInput');
    const dropdown = document.getElementById('searchDropdown');

    input.addEventListener('input', () => this.query(input.value.trim()));
    input.addEventListener('focus', () => { if (input.value.trim()) this.query(input.value.trim()); });
    document.addEventListener('click', e => {
      if (!e.target.closest('#searchWrapper')) dropdown.classList.remove('open');
    });
  },

  query(q) {
    const dropdown = document.getElementById('searchDropdown');
    if (!q) { dropdown.classList.remove('open'); return; }
    const lower = q.toLowerCase();
    const results = RULES.filter(r =>
      String(r.id).includes(q) ||
      r.title.toLowerCase().includes(lower) ||
      r.explanation.toLowerCase().includes(lower)
    ).slice(0, 8);

    if (!results.length) { dropdown.classList.remove('open'); return; }

    dropdown.innerHTML = results.map(r => `
      <div class="sd-item" data-rule-id="${r.id}">
        <div class="sd-num">Rule #${r.id}</div>
        <div class="sd-title">${escHtml(r.title)}</div>
      </div>
    `).join('');
    dropdown.classList.add('open');
    dropdown.querySelectorAll('.sd-item').forEach(el => {
      el.addEventListener('click', () => {
        const rule = RULE_MAP[parseInt(el.dataset.ruleId)];
        if (rule) { openRuleModal(rule); dropdown.classList.remove('open'); document.getElementById('searchInput').value = ''; }
      });
    });
  }
};

// ============================================
// VIEWS RENDERER
// ============================================
const Views = {

  // ---- HOME ----
  renderHome() {
    const msg = MOTIVATIONAL[Math.floor(Math.random() * MOTIVATIONAL.length)];
    // Motivational msg — inject if container exists
    const heroSection = document.querySelector('#view-home .hero-section');
    const existingMsg = document.getElementById('motivationalMsg');
    if (existingMsg) existingMsg.remove();

    // Stats
    const completed = Progress.totalCompleted();
    const pct = Math.round((completed / RULES.length) * 100);
    const acc = Progress.accuracy();
    const xp = Progress.xp;
    const streak = Progress.streak;

    document.getElementById('qsRulesStudied').textContent = completed;
    document.getElementById('qsAccuracy').textContent = acc + '%';
    document.getElementById('qsXP').textContent = xp;
    document.getElementById('qsStreak').textContent = streak;
    document.getElementById('opBar').style.width = pct + '%';
    document.getElementById('opPercent').textContent = pct + '%';
    document.getElementById('heroCompleted').textContent = `${completed} / ${RULES.length}`;
    document.getElementById('heroStreakNum').textContent = `${streak} Day${streak !== 1 ? 's' : ''}`;
    document.getElementById('topbarXP').textContent = xp;
    document.getElementById('sidebarStreak').textContent = streak;

    // Continue section — show incomplete rules or first few
    const continueGrid = document.getElementById('continueCards');
    continueGrid.innerHTML = '';
    const incomplete = RULES.filter(r => !Progress.getRule(r.id).completed).slice(0, 4);
    const toShow = incomplete.length ? incomplete : RULES.slice(0, 4);
    toShow.forEach(rule => continueGrid.appendChild(buildRuleCard(rule)));
  },

  // ---- RULES ----
  renderRules(filter = 'all') {
    const grid = document.getElementById('rulesGrid');
    const empty = document.getElementById('rulesEmpty');
    grid.innerHTML = '';

    let filtered = RULES;
    if (filter === 'completed') filtered = RULES.filter(r => Progress.getRule(r.id).completed);
    else if (filter === 'incomplete') filtered = RULES.filter(r => !Progress.getRule(r.id).completed);
    else if (filter === 'favorites') filtered = RULES.filter(r => Progress.isFavorite(r.id));
    else if (filter === 'weak') {
      const weakIds = new Set(Progress.weakRules(120));
      filtered = RULES.filter(r => weakIds.has(r.id));
    }

    if (!filtered.length) { empty.classList.remove('hidden'); return; }
    empty.classList.add('hidden');

    // Skeleton first
    const skels = Array.from({ length: Math.min(filtered.length, 6) }, () => {
      const s = document.createElement('div');
      s.className = 'skeleton skel-card';
      grid.appendChild(s);
      return s;
    });

    requestAnimationFrame(() => {
      skels.forEach(s => s.remove());
      filtered.forEach(rule => grid.appendChild(buildRuleCard(rule, {
        onFavChange: () => { if (filter === 'favorites') this.renderRules('favorites'); }
      })));
    });
  },

  // ---- QUIZ ----
  renderQuiz() {
    const container = document.getElementById('quizContainer');
    container.innerHTML = '';

    // Show current rule's next unanswered quiz
    const rule = RULES.find(r => !Progress.getRule(r.id).completed) || RULES[0];
    if (!rule) { container.innerHTML = '<div class="empty-state"><div class="es-icon">🏆</div><div class="es-text">All rules completed!</div></div>'; return; }

    const prog = Progress.getRule(rule.id);
    let qIdx = Math.min(prog.quizIdx || 0, rule.quiz.length - 1);

    const card = document.createElement('div');
    card.style.cssText = 'background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:26px;max-width:600px;';
    card.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
        <div style="font-size:12px;color:var(--accent);font-weight:700;">Rule #${rule.id} — ${escHtml(rule.title)}</div>
        <button class="btn-outline" style="font-size:12px;padding:6px 12px;" id="skipRuleBtn">Skip Rule →</button>
      </div>
      <div style="background:var(--bg2);border-left:3px solid var(--accent);padding:12px 14px;border-radius:0 8px 8px 0;margin-bottom:18px;font-size:13px;color:var(--text2);">${escHtml(rule.explanation)}</div>
      <div id="quizArea"></div>
    `;
    container.appendChild(card);

    document.getElementById('skipRuleBtn').addEventListener('click', () => {
      Progress.markCompleted(rule.id);
      updateAllUI();
      this.renderQuiz();
    });

    renderQuizQuestion(rule, qIdx, document.getElementById('quizArea'), {
      showNext: true,
      showAI: true,
      onAnswer: (isCorrect) => {
        Progress.recordAnswer(rule.id, isCorrect);
        updateAllUI();
        if (isCorrect) showToast('🎯 +10 XP!');
      },
      onNext: () => {
        const nextIdx = qIdx + 1;
        if (nextIdx < rule.quiz.length) {
          prog.quizIdx = nextIdx; Progress.save();
          this.renderQuiz();
        } else {
          Progress.markCompleted(rule.id);
          updateAllUI();
          showToast('✅ Rule completed! +20 XP bonus!');
          this.renderQuiz();
        }
      }
    });
  },

  // ---- WEAK ----
  renderWeak() {
    const grid = document.getElementById('weakGrid');
    const empty = document.getElementById('weakEmpty');
    grid.innerHTML = '';
    const weakIds = Progress.weakRules(120);
    if (!weakIds.length) { empty.classList.remove('hidden'); return; }
    empty.classList.add('hidden');
    weakIds.forEach(id => {
      const rule = RULE_MAP[id];
      if (rule) grid.appendChild(buildRuleCard(rule));
    });
  },

  // ---- FAVORITES ----
  renderFavorites() {
    const grid = document.getElementById('favGrid');
    const empty = document.getElementById('favEmpty');
    grid.innerHTML = '';
    const favRules = RULES.filter(r => Progress.isFavorite(r.id));
    if (!favRules.length) { empty.classList.remove('hidden'); return; }
    empty.classList.add('hidden');
    favRules.forEach(rule => grid.appendChild(buildRuleCard(rule, {
      onFavChange: () => this.renderFavorites()
    })));
  },

  // ---- STATS ----
  renderStats() {
    const completed = Progress.totalCompleted();
    const correct = Progress.totalCorrect();
    const wrong = Progress.totalWrong();
    const total = correct + wrong;
    const acc = Progress.accuracy();

    document.getElementById('statCompleted').textContent = `${completed} / ${RULES.length}`;
    document.getElementById('statBar').style.width = Math.round((completed / RULES.length) * 100) + '%';
    document.getElementById('statAccuracy').textContent = acc + '%';
    document.getElementById('statXP').textContent = Progress.xp;
    document.getElementById('statStreak').textContent = '🔥 ' + Progress.streak;
    document.getElementById('statCorrect').textContent = correct;
    document.getElementById('statWrong').textContent = wrong;
    document.getElementById('abCorrectBar').style.width = total ? Math.round((correct / total) * 100) + '%' : '0%';
    document.getElementById('abWrongBar').style.width = total ? Math.round((wrong / total) * 100) + '%' : '0%';

    const weakList = document.getElementById('statsWeakList');
    weakList.innerHTML = '';
    const weakIds = Progress.weakRules(8);
    if (!weakIds.length) {
      weakList.innerHTML = '<p style="color:var(--text2);font-size:14px;">No weak topics yet — keep practising!</p>';
    } else {
      weakIds.forEach(id => {
        const rule = RULE_MAP[id];
        const prog = Progress.getRule(id);
        if (!rule) return;
        const item = document.createElement('div');
        item.className = 'weak-item';
        item.innerHTML = `
          <div>
            <div style="font-size:11px;color:var(--text3);margin-bottom:2px;">Rule #${rule.id}</div>
            <div class="wi-title">${escHtml(rule.title)}</div>
          </div>
          <div style="text-align:right;">
            <div class="wi-wrong">${prog.wrong} wrong</div>
            <div style="font-size:11px;color:var(--green);">${prog.correct} correct</div>
          </div>
        `;
        item.addEventListener('click', () => openRuleModal(rule));
        weakList.appendChild(item);
      });
    }
  }
};

// ============================================
// TEST MODE
// ============================================
const TestMode = {
  questions: [],
  current: 0,
  score: 0,
  timer: null,
  timeLeft: 30,
  answers: [],

  generateQuestions(n) {
    // Gather all questions from all rules
    const pool = [];
    RULES.forEach(rule => {
      rule.quiz.forEach((q, qi) => {
        if (q.question && Array.isArray(q.options)) pool.push({ rule, q, qi });
      });
    });
    // Shuffle and pick n
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, n);
  },

  start() {
    const n = parseInt(document.querySelector('input[name="testSize"]:checked').value);
    const useTimer = document.getElementById('timerToggle').checked;
    this.questions = this.generateQuestions(n);
    this.current = 0; this.score = 0; this.answers = [];
    this.timeLeft = 30;

    document.getElementById('testSetup').classList.add('hidden');
    document.getElementById('testResult').classList.add('hidden');
    const activeEl = document.getElementById('testActive');
    activeEl.classList.remove('hidden');
    this.renderQuestion(useTimer);
  },

  renderQuestion(useTimer) {
    const activeEl = document.getElementById('testActive');
    if (this.current >= this.questions.length) { this.finish(); return; }

    const { rule, q } = this.questions[this.current];
    const labels = ['A', 'B', 'C', 'D'];
    const pct = Math.round(((this.current) / this.questions.length) * 100);

    activeEl.innerHTML = `
      <div class="test-active-container">
        <div class="test-header">
          <div>
            <div class="test-progress-info">Q ${this.current + 1} / ${this.questions.length}</div>
            <div style="margin-top:6px;">
              <div class="progress-bar-track" style="width:200px;">
                <div class="progress-bar-fill" style="width:${pct}%"></div>
              </div>
            </div>
          </div>
          <div>
            <div class="test-score-live">Score: ${this.score}/${this.current}</div>
            ${useTimer ? `<div class="test-timer" id="testTimerEl">${this.timeLeft}s</div>` : ''}
          </div>
        </div>
        <div class="test-card">
          <div class="test-rule-tag">📌 Rule #${rule.id} — ${escHtml(rule.title)}</div>
          <div class="test-q">${escHtml(q.question)}</div>
          <div class="quiz-options" id="testOptions">
            ${q.options.map((opt, i) => `
              <button class="quiz-opt" data-idx="${i}">
                <span class="opt-label">${labels[i]}</span> ${escHtml(opt)}
              </button>
            `).join('')}
          </div>
          <div class="quiz-feedback hidden" id="testFeedback"></div>
        </div>
        <div id="testNavArea" class="hidden" style="text-align:center;margin-top:16px;">
          <button class="btn-primary" id="testNextBtn">
            ${this.current < this.questions.length - 1 ? 'Next →' : 'Finish Test ✓'}
          </button>
        </div>
      </div>
    `;

    const optEls = activeEl.querySelectorAll('.quiz-opt');
    let answered = false;

    const handleAnswer = (selectedIdx) => {
      if (answered) return;
      answered = true;
      if (this.timer) clearInterval(this.timer);

      const correct = selectedIdx === q.answer;
      if (correct) { this.score++; }
      this.answers.push({ rule, q, selectedIdx, correct });
      Progress.recordAnswer(rule.id, correct);
      updateAllUI();

      optEls.forEach((btn, i) => {
        btn.disabled = true;
        if (i === q.answer) btn.classList.add('correct');
        else if (i === selectedIdx && !correct) btn.classList.add('wrong');
      });

      const fb = document.getElementById('testFeedback');
      fb.classList.remove('hidden');
      fb.className = `quiz-feedback ${correct ? 'correct' : 'wrong'}`;
      fb.textContent = correct ? '✓ Correct! +10 XP' : `✗ Wrong. Answer: "${q.options[q.answer]}"`;

      document.getElementById('testNavArea').classList.remove('hidden');
      document.getElementById('testNextBtn').addEventListener('click', () => {
        this.current++;
        this.timeLeft = 30;
        this.renderQuestion(useTimer);
      });
    };

    optEls.forEach(btn => {
      btn.addEventListener('click', () => handleAnswer(parseInt(btn.dataset.idx)));
    });

    // Keyboard
    const keyH = (e) => {
      const map = { '1': 0, '2': 1, '3': 2, '4': 3 };
      if (!answered && map[e.key] !== undefined) { handleAnswer(map[e.key]); document.removeEventListener('keydown', keyH); }
      if (e.key === 'ArrowRight' && answered) {
        document.removeEventListener('keydown', keyH);
        this.current++; this.timeLeft = 30; this.renderQuestion(useTimer);
      }
    };
    document.addEventListener('keydown', keyH);

    // Timer
    if (useTimer) {
      const timerEl = document.getElementById('testTimerEl');
      this.timer = setInterval(() => {
        this.timeLeft--;
        if (timerEl) {
          timerEl.textContent = this.timeLeft + 's';
          if (this.timeLeft <= 5) timerEl.classList.add('danger');
        }
        if (this.timeLeft <= 0) {
          clearInterval(this.timer);
          handleAnswer(-1); // auto-wrong
        }
      }, 1000);
    }
  },

  finish() {
    document.getElementById('testActive').classList.add('hidden');
    const resultEl = document.getElementById('testResult');
    resultEl.classList.remove('hidden');

    const total = this.questions.length;
    const pct = Math.round((this.score / total) * 100);
    const isPerfect = pct === 100;
    const emoji = pct >= 80 ? '🏆' : pct >= 60 ? '🎯' : pct >= 40 ? '📚' : '💪';
    const msg = pct >= 80 ? 'Outstanding!' : pct >= 60 ? 'Good Work!' : pct >= 40 ? 'Keep Practising!' : 'Don\'t Give Up!';

    if (isPerfect) { setTimeout(() => Confetti.fire(), 300); }

    resultEl.innerHTML = `
      <div class="test-result-container">
        <div class="result-emoji">${emoji}</div>
        <div class="result-title">${msg}</div>
        <div class="result-score">${this.score} / ${total}</div>
        <div class="result-sub">${pct}% accuracy • ${this.score * 10} XP earned</div>
        <div class="result-breakdown">
          <div class="rb-row"><span class="rb-label">Total Questions</span><span class="rb-val">${total}</span></div>
          <div class="rb-row"><span class="rb-label">Correct</span><span class="rb-val green">${this.score}</span></div>
          <div class="rb-row"><span class="rb-label">Wrong</span><span class="rb-val red">${total - this.score}</span></div>
          <div class="rb-row"><span class="rb-label">Accuracy</span><span class="rb-val">${pct}%</span></div>
        </div>
        <div class="result-actions">
          <button class="btn-primary" id="testAgainBtn">Try Again ↺</button>
          <button class="btn-outline" id="testHomeBtn">Back to Home</button>
        </div>
        ${isPerfect ? '<div style="margin-top:16px;font-size:13px;color:var(--gold);">🌟 Perfect Score! You\'re incredible!</div>' : ''}
      </div>
    `;

    document.getElementById('testAgainBtn').addEventListener('click', () => {
      resultEl.classList.add('hidden');
      document.getElementById('testSetup').classList.remove('hidden');
    });
    document.getElementById('testHomeBtn').addEventListener('click', () => app.switchView('home'));
  }
};

// ============================================
// APP CONTROLLER
// ============================================
const app = {
  currentView: 'home',

  switchView(name) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.nav-item, .bnav-item').forEach(b => {
      b.classList.toggle('active', b.dataset.view === name);
    });
    const viewEl = document.getElementById('view-' + name);
    if (viewEl) viewEl.classList.add('active');
    this.currentView = name;

    // Render view content
    if (name === 'home') Views.renderHome();
    else if (name === 'rules') Views.renderRules('all');
    else if (name === 'quiz') Views.renderQuiz();
    else if (name === 'weak') Views.renderWeak();
    else if (name === 'favorites') Views.renderFavorites();
    else if (name === 'stats') Views.renderStats();

    // Scroll to top
    document.getElementById('mainContent').scrollTo({ top: 0, behavior: 'smooth' });

    // Close sidebar on mobile
    if (window.innerWidth < 900) {
      document.getElementById('sidebar').classList.remove('open');
      document.getElementById('sidebarOverlay').classList.remove('open');
    }
  },

  init() {
    // Check/update streak
    Progress.checkStreak();

    // Nav buttons
    document.querySelectorAll('.nav-item, .bnav-item').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.view) this.switchView(btn.dataset.view);
      });
    });

    // Filter buttons on rules view
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        Views.renderRules(btn.dataset.filter);
      });
    });

    // Test mode start
    document.getElementById('startTestBtn').addEventListener('click', () => TestMode.start());

    // Theme
    Theme.init();

    // Settings — multi-provider AI
    const initSettings = () => {
      const savedProvider = Store.get('gp_provider', 'gemini');
      let currentProvider = savedProvider;

      // Render provider help
      const updateHelp = (p) => {
        const helpEl = document.getElementById('providerHelp');
        const statusEl = document.getElementById('apiKeyStatus');
        const apiInput = document.getElementById('apiKeyInput');
        if (helpEl) helpEl.innerHTML = AI_PROVIDERS[p].helpHtml;
        if (apiInput) {
          apiInput.placeholder = AI_PROVIDERS[p].placeholder;
          const saved = Store.get('gp_apikey_' + p, '');
          apiInput.value = saved ? '••••••••••••' + saved.slice(-4) : '';
          if (statusEl) {
            statusEl.textContent = saved ? `✓ ${AI_PROVIDERS[p].name} key saved` : '';
            statusEl.className = 'api-key-status' + (saved ? ' ok' : '');
          }
        }
      };

      // Highlight active provider btn
      const updateProviderBtns = (p) => {
        document.querySelectorAll('.provider-btn').forEach(btn => {
          btn.classList.toggle('active', btn.dataset.provider === p);
        });
      };

      updateHelp(savedProvider);
      updateProviderBtns(savedProvider);

      // Provider button clicks
      document.querySelectorAll('.provider-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          currentProvider = btn.dataset.provider;
          Store.set('gp_provider', currentProvider);
          updateProviderBtns(currentProvider);
          updateHelp(currentProvider);
        });
      });

      // Clear input on focus so user can type new key
      const apiInput = document.getElementById('apiKeyInput');
      if (apiInput) {
        apiInput.addEventListener('focus', () => {
          const saved = Store.get('gp_apikey_' + currentProvider, '');
          if (saved) apiInput.value = '';
        });
      }

      // Save key
      document.getElementById('saveApiKey').addEventListener('click', () => {
        const key = (apiInput ? apiInput.value.trim() : '');
        const statusEl = document.getElementById('apiKeyStatus');
        if (!key || key.length < 8) {
          if (statusEl) { statusEl.textContent = '✗ Key too short — paste the full key.'; statusEl.className = 'api-key-status err'; }
          return;
        }
        Store.set('gp_apikey_' + currentProvider, key);
        Store.set('gp_provider', currentProvider);
        if (statusEl) { statusEl.textContent = `✓ ${AI_PROVIDERS[currentProvider].name} key saved!`; statusEl.className = 'api-key-status ok'; }
        if (apiInput) apiInput.value = '••••••••••••' + key.slice(-4);
        showToast(`🤖 ${AI_PROVIDERS[currentProvider].name} key saved!`);
      });
    };
    initSettings();

    // Reset progress
    document.getElementById('resetProgressBtn').addEventListener('click', () => {
      if (confirm('Reset ALL progress? This cannot be undone.')) {
        Progress.reset();
        updateAllUI();
        showToast('Progress reset.');
        this.switchView('home');
      }
    });

    // Mobile sidebar toggle
    const sidebar = document.getElementById('sidebar');
    const overlay = document.createElement('div');
    overlay.id = 'sidebarOverlay';
    document.body.appendChild(overlay);
    document.getElementById('menuToggle').addEventListener('click', () => {
      sidebar.classList.toggle('open');
      overlay.classList.toggle('open');
    });
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('open');
    });

    // Search
    Search.init();

    // Keyboard shortcuts
    document.addEventListener('keydown', e => {
      // / or Cmd+K = focus search
      if ((e.key === '/' || (e.key === 'k' && (e.metaKey || e.ctrlKey))) && !e.target.matches('input, textarea')) {
        e.preventDefault();
        document.getElementById('searchInput').focus();
      }
      // D = toggle dark mode
      if (e.key === 'd' && !e.target.matches('input, textarea')) {
        Theme.toggle();
      }
      // Esc = close modals
      if (e.key === 'Escape') {
        closeModal();
        document.getElementById('aiModal').classList.add('hidden');
        document.body.style.overflow = '';
        document.getElementById('searchDropdown').classList.remove('open');
      }
    });

    // Initial render
    Views.renderHome();

    // Remove loading screen
    setTimeout(() => {
      document.getElementById('loadingScreen').classList.add('hidden');
    }, 1400);
  }
};

function updateAllUI() {
  document.getElementById('topbarXP').textContent = Progress.xp;
  document.getElementById('sidebarStreak').textContent = Progress.streak;
  if (app.currentView === 'home') Views.renderHome();
  else if (app.currentView === 'stats') Views.renderStats();
}

// ============================================
// BOOT
// ============================================
document.addEventListener('DOMContentLoaded', () => app.init());

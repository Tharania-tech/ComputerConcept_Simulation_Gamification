/* =====================================================
   MAIN.JS – shared utilities, filtering, and feedback
   ===================================================== */

let activeCategory = 'all';

function filterByCategory(cat, btn) {
  activeCategory = cat;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  filterLabs();
}

function filterLabs() {
  const input = document.getElementById('searchInput');
  const q = input ? input.value.toLowerCase().trim() : '';
  document.querySelectorAll('.lab-card').forEach(card => {
    const title = (card.dataset.title || '').toLowerCase();
    const cat = card.dataset.category || '';
    const matchSearch = !q || title.includes(q);
    const matchCat = activeCategory === 'all' || cat === activeCategory;
    card.classList.toggle('hidden', !(matchSearch && matchCat));
  });
}

// Stagger card animations
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.lab-card').forEach((card, i) => {
    card.style.animationDelay = `${Math.min(i * 0.025, 0.8)}s`;
  });
});

// Particle generator for lab pages
function spawnParticles(color) {
  const wrap = document.getElementById('particles');
  if (!wrap) return;
  wrap.innerHTML = '';
  for (let i = 0; i < 24; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 10 + 5;
    const delay = Math.random() * 6;
    const duration = Math.random() * 9 + 7;
    const left = Math.random() * 100;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${left}%;
      background:${color || '#EB7A15'};
      opacity:0.22;
      animation-duration:${duration}s;
      animation-delay:${delay}s;
    `;
    wrap.appendChild(p);
  }
}

// Toast notification
function showToast(msg, icon = '🏆') {
  const toast = document.getElementById('achievementToast');
  if (!toast) return;
  const msgEl = document.getElementById('toastMsg');
  const iconEl = toast.querySelector('.toast-icon');
  if (msgEl) msgEl.textContent = msg;
  if (iconEl) iconEl.textContent = icon;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3200);
}

// Progress update
function updateProgress(pct) {
  const fill = document.getElementById('progressFill');
  const text = document.getElementById('progressText');
  const clamped = Math.max(0, Math.min(100, pct));
  if (fill) fill.style.width = clamped + '%';
  if (text) text.textContent = Math.round(clamped) + '%';
}

// Score update
let currentScore = 0;
function addScore(pts) {
  currentScore += pts;
  const el = document.getElementById('score');
  if (el) el.textContent = currentScore;
  showToast(`+${pts} points!`, '⭐');
}

// Go to next lab
function goNext() {
  const id = parseInt(document.body.dataset.id || '1', 10);
  if (id < 48) {
    fetch('/api/labs')
      .then(r => r.json())
      .then(labs => {
        const next = labs.find(l => parseInt(l.id, 10) === id + 1);
        if (next) window.location.href = '/lab/' + next.slug;
      });
  } else {
    window.location.href = '/';
  }
}

function startGame() {
  const overlay = document.getElementById('sceneOverlay');
  const gameArea = document.getElementById('gameArea');
  if (overlay) overlay.style.display = 'none';
  if (gameArea) gameArea.style.display = 'block';
  if (typeof window.initGame === 'function' && window.LAB_SLUG) {
    window.initGame(window.LAB_SLUG);
  }
  gameArea?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function restartGame() {
  currentScore = 0;
  const el = document.getElementById('score');
  if (el) el.textContent = '0';
  updateProgress(0);
  const nextBtn = document.getElementById('nextBtn');
  const hintBox = document.getElementById('hintBox');
  if (nextBtn) nextBtn.style.display = 'none';
  if (hintBox) hintBox.style.display = 'none';
  if (typeof window.initGame === 'function' && window.LAB_SLUG) {
    window.initGame(window.LAB_SLUG);
  }
}

function showHint() {
  const box = document.getElementById('hintBox');
  if (!box) return;
  box.style.display = 'block';
  box.textContent = '💡 ' + (window._currentHint || 'Read the knowledge cards below for clues!');
}

function gameComplete() {
  updateProgress(100);
  const nextBtn = document.getElementById('nextBtn');
  if (nextBtn) nextBtn.style.display = 'inline-block';
  showToast('Lab Complete! Great job!', '🎓');
}

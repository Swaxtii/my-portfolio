// ---------- Project filter ----------
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.project-card');
filterBtns.forEach(btn => btn.addEventListener('click', () => {
  filterBtns.forEach(b => b.classList.toggle('active', b === btn));
  const f = btn.dataset.filter;
  cards.forEach(c => c.classList.toggle('hidden', f !== 'all' && c.dataset.cat !== f));
}));

// ---------- Dark / light theme ----------
const themeBtn = document.querySelector('.theme-toggle');
function applyTheme(dark) {
  document.documentElement.toggleAttribute('data-theme', dark);
  if (dark) document.documentElement.setAttribute('data-theme', 'dark');
  themeBtn.textContent = dark ? '☀️' : '🌙';
  themeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
}
applyTheme(document.documentElement.getAttribute('data-theme') === 'dark');
themeBtn.addEventListener('click', () => {
  const dark = document.documentElement.getAttribute('data-theme') !== 'dark';
  applyTheme(dark);
  try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
});
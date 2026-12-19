const grid = document.getElementById('game-grid');
const search = document.getElementById('search');
const count = document.getElementById('game-count');
const empty = document.getElementById('empty');
const modal = document.getElementById('player-modal');
const frame = document.getElementById('game-frame');
const playerTitle = document.getElementById('player-title');
let activeFilter = 'All';

function renderGames() {
  const term = search.value.trim().toLowerCase();
  const games = (window.GAMES || []).filter(game =>
    (activeFilter === 'All' || game.category === activeFilter) &&
    `${game.title} ${game.description} ${game.category}`.toLowerCase().includes(term)
  );
  grid.innerHTML = '';
  count.textContent = `${games.length} ${games.length === 1 ? 'GAME' : 'GAMES'}`;
  empty.hidden = games.length !== 0;
  games.forEach(game => {
    const card = document.createElement('article');
    card.className = 'game-card';
    card.tabIndex = 0;
    card.innerHTML = `<div class="game-cover"><span class="cover-symbol">${escapeHTML(game.symbol || '▶')}</span></div>
      <div class="game-info"><h3>${escapeHTML(game.title)}</h3><p>${escapeHTML(game.description || 'Ready when you are.')}</p>
      <div class="game-meta"><span class="tag">${escapeHTML(game.category || 'Other')}</span><span class="play">PLAY <span>↗</span></span></div></div>`;
    card.addEventListener('click', () => openGame(game));
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openGame(game); });
    grid.appendChild(card);
  });
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
function openGame(game) {
  playerTitle.textContent = game.title;
  frame.src = game.file;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeGame() {
  modal.hidden = true;
  frame.src = 'about:blank';
  document.body.style.overflow = '';
}
document.getElementById('filters').addEventListener('click', e => {
  const button = e.target.closest('button[data-filter]');
  if (!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll('.filter').forEach(item => item.classList.toggle('active', item === button));
  renderGames();
});
search.addEventListener('input', renderGames);
document.getElementById('close-player').addEventListener('click', closeGame);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeGame(); });
renderGames();
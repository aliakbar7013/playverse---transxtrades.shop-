/**
 * PLAYVERSE - MAIN APPLICATION CONTROLLER
 */

class PlayVerseApp {
  constructor() {
    this.games = gamesData;
    this.currentCategory = 'All';
    this.currentQuery = '';
    this.theme = localStorage.getItem('playverse_theme') || 'dark';

    document.addEventListener('DOMContentLoaded', () => this.init());
  }

  init() {
    this.applyTheme(this.theme);
    this.bindEvents();

    // Initialize Filter and Search
    window.filterController.init('categoriesContainer', (category) => {
      this.currentCategory = category;
      this.renderGamesGrid();
    });

    window.searchController.init('navSearchInput', (query) => {
      this.currentQuery = query;
      this.renderGamesGrid();
    });

    // Render All Sections
    this.renderTrendingSlider();
    this.renderFeaturedGames();
    this.renderGamesGrid();
    this.renderPopularGames();
    this.renderNewGames();
  }

  bindEvents() {
    // Theme toggle
    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        this.theme = this.theme === 'dark' ? 'light' : 'dark';
        this.applyTheme(this.theme);
      });
    }

    // Profile Modal trigger
    const profileBtn = document.getElementById('profileBtn');
    const profileModal = document.getElementById('profileModal');
    const modalClose = document.getElementById('modalCloseBtn');

    if (profileBtn && profileModal) {
      profileBtn.addEventListener('click', () => profileModal.classList.add('active'));
    }
    if (modalClose && profileModal) {
      modalClose.addEventListener('click', () => profileModal.classList.remove('active'));
      profileModal.addEventListener('click', (e) => {
        if (e.target === profileModal) profileModal.classList.remove('active');
      });
    }
  }

  applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('playverse_theme', theme);
    const themeIcon = document.getElementById('themeIcon');
    if (themeIcon) {
      themeIcon.textContent = theme === 'dark' ? '🌙' : '☀️';
    }
  }

  // 1. Render Infinite Horizontal Trending Track
  renderTrendingSlider() {
    const track = document.getElementById('trendingTrack');
    if (!track) return;

    const trendingGames = this.games.filter(g => g.isTrending);
    // Duplicate array to achieve seamless infinite looping scroll
    const items = [...trendingGames, ...trendingGames];

    track.innerHTML = items.map(game => `
      <a href="${game.url}" class="trending-card">
        <img src="${game.image}" alt="${game.title}" class="trending-thumb" loading="lazy" />
        <div class="trending-info">
          <span class="trending-name">${game.title}</span>
          <span class="trending-category">🔥 ${game.category} • ${game.plays}</span>
        </div>
        <div class="trending-play-icon">▶</div>
      </a>
    `).join('');
  }

  // 2. Render Featured Games
  renderFeaturedGames() {
    const container = document.getElementById('featuredContainer');
    if (!container) return;

    const featured = this.games.filter(g => g.isFeatured);
    container.innerHTML = featured.map(game => `
      <div class="featured-card reveal-on-scroll">
        <div class="featured-img-wrap">
          <img src="${game.image}" alt="${game.title}" loading="lazy" />
          <div class="featured-overlay-badge">⭐ FEATURED CHOICE</div>
        </div>
        <div class="featured-body">
          <div class="featured-tags">
            <span class="tag-badge tag-genre">${game.category}</span>
            <span class="tag-badge ${this.getDifficultyClass(game.difficulty)}">${game.difficulty}</span>
          </div>
          <h3 class="featured-name">${game.title}</h3>
          <p class="featured-desc">${game.description}</p>
          <div class="featured-footer">
            <div class="rating-badge">★ ${game.rating} (${game.plays})</div>
            <a href="${game.url}" class="btn btn-primary">▶ Play Now</a>
          </div>
        </div>
      </div>
    `).join('');
  }

  // 3. Render Main Filterable & Searchable Games Grid
  renderGamesGrid() {
    const grid = document.getElementById('mainGamesGrid');
    if (!grid) return;

    const filtered = window.searchController.filterGames(this.games, this.currentQuery, this.currentCategory);

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="no-results">
          <span class="no-results-icon">🔍</span>
          <h3>No games found</h3>
          <p>Try searching for another keyword or selecting a different category filter.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(game => `
      <a href="${game.url}" class="game-card">
        <div class="game-card-thumb-wrap">
          <img src="${game.image}" alt="${game.title}" class="game-card-thumb" loading="lazy" />
          ${game.isNew ? '<span class="game-card-badge-new">NEW</span>' : ''}
          <div class="game-card-play-overlay">
            <div class="play-circle-btn">▶</div>
          </div>
        </div>
        <div class="game-card-body">
          <div class="game-card-header">
            <h4 class="game-card-title">${game.title}</h4>
            <span style="font-size: 0.8rem; color: #F59E0B; font-weight: 700;">★ ${game.rating}</span>
          </div>
          <p class="game-card-desc">${game.description}</p>
          <div class="game-card-tags">
            <span class="tag-badge tag-genre">${game.category}</span>
            <span class="tag-badge ${this.getDifficultyClass(game.difficulty)}">${game.difficulty}</span>
          </div>
        </div>
      </a>
    `).join('');

    // Re-bind 3D tilt interaction to newly rendered cards
    const cards = grid.querySelectorAll('.game-card');
    window.animationEngine.bindCardTilt(cards);
  }

  // 4. Render Popular Games Section
  renderPopularGames() {
    const container = document.getElementById('popularGamesList');
    if (!container) return;

    const popular = this.games.filter(g => g.isPopular).slice(0, 3);
    container.innerHTML = popular.map(game => `
      <a href="${game.url}" class="mini-game-card">
        <img src="${game.image}" alt="${game.title}" class="mini-game-thumb" loading="lazy" />
        <div class="mini-game-info">
          <h4 class="mini-game-title">${game.title}</h4>
          <p class="mini-game-desc">${game.description}</p>
          <span style="font-size: 0.78rem; color: #6366F1; font-weight: 700; margin-top: 0.2rem;">
            🔥 ${game.plays} Players
          </span>
        </div>
      </a>
    `).join('');
  }

  // 5. Render New Games Section
  renderNewGames() {
    const container = document.getElementById('newGamesList');
    if (!container) return;

    const newGames = this.games.filter(g => g.isNew).slice(0, 3);
    container.innerHTML = newGames.map(game => `
      <a href="${game.url}" class="mini-game-card">
        <img src="${game.image}" alt="${game.title}" class="mini-game-thumb" loading="lazy" />
        <div class="mini-game-info">
          <div style="display:flex; align-items:center; gap:0.5rem;">
            <h4 class="mini-game-title">${game.title}</h4>
            <span class="tag-badge" style="background: rgba(236, 72, 153, 0.2); color: #F472B6; font-size: 0.65rem;">NEW</span>
          </div>
          <p class="mini-game-desc">${game.description}</p>
          <span style="font-size: 0.78rem; color: var(--text-muted); margin-top: 0.2rem;">
            Category: ${game.category}
          </span>
        </div>
      </a>
    `).join('');
  }

  getDifficultyClass(diff) {
    switch (diff.toLowerCase()) {
      case 'easy': return 'tag-diff-easy';
      case 'medium': return 'tag-diff-medium';
      case 'hard': return 'tag-diff-hard';
      default: return 'tag-diff-easy';
    }
  }
}

window.playVerseApp = new PlayVerseApp();

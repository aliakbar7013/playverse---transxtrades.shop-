/**
 * PLAYVERSE - CATEGORY FILTERING CONTROLLER
 */

class FilterController {
  constructor() {
    this.activeCategory = 'All';
    this.onFilterChangeCallback = null;
  }

  init(containerId, onFilterChange) {
    this.container = document.getElementById(containerId);
    this.onFilterChangeCallback = onFilterChange;
    this.renderCategoryChips();
  }

  renderCategoryChips() {
    if (!this.container) return;

    this.container.innerHTML = categoriesList.map(cat => `
      <button class="category-chip ${cat === this.activeCategory ? 'active' : ''}" data-category="${cat}">
        ${this.getCategoryIcon(cat)} ${cat}
      </button>
    `).join('');

    this.container.querySelectorAll('.category-chip').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const category = e.currentTarget.getAttribute('data-category');
        this.setCategory(category);
      });
    });
  }

  setCategory(category) {
    this.activeCategory = category;
    
    // Update chip active states
    if (this.container) {
      this.container.querySelectorAll('.category-chip').forEach(btn => {
        if (btn.getAttribute('data-category') === category) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });
    }

    if (typeof this.onFilterChangeCallback === 'function') {
      this.onFilterChangeCallback(this.activeCategory);
    }
  }

  getCategoryIcon(cat) {
    switch(cat) {
      case 'All': return '✨';
      case 'Arcade': return '🕹️';
      case 'Endless': return '🏃';
      case 'Puzzle': return '🧩';
      case 'Physics': return '⚙️';
      case 'Action': return '💥';
      case 'Casual': return '🎯';
      case 'Strategy': return '🧠';
      case 'Racing': return '🏎️';
      default: return '🎮';
    }
  }
}

window.filterController = new FilterController();

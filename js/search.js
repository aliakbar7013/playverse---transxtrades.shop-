/**
 * PLAYVERSE - INSTANT SEARCH CONTROLLER
 */

class SearchController {
  constructor() {
    this.searchQuery = '';
    this.onSearchCallback = null;
  }

  init(searchInputId, onSearch) {
    this.searchInput = document.getElementById(searchInputId);
    this.onSearchCallback = onSearch;

    if (this.searchInput) {
      this.searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.trim().toLowerCase();
        if (typeof this.onSearchCallback === 'function') {
          this.onSearchCallback(this.searchQuery);
        }
      });
    }
  }

  filterGames(games, query, selectedCategory = 'All') {
    return games.filter(game => {
      const matchesCategory = (selectedCategory === 'All') || 
                              (game.category.toLowerCase() === selectedCategory.toLowerCase());
      
      if (!query) return matchesCategory;

      const titleMatch = game.title.toLowerCase().includes(query);
      const descMatch = game.description.toLowerCase().includes(query);
      const categoryMatch = game.category.toLowerCase().includes(query);

      return matchesCategory && (titleMatch || descMatch || categoryMatch);
    });
  }
}

window.searchController = new SearchController();

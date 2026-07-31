/**
 * PLAYVERSE - GAME MARKETPLACE DATA STORE
 * 
 * Scalability Architecture:
 * To add a new game to PlayVerse:
 * 1. Place cover image in `/images/games/<game-id>.jpg`
 * 2. Create game playable folder in `/games/<game-id>/index.html`
 * 3. Add an object entry to the `gamesData` array below.
 */

const gamesData = [
  {
    id: 'stack-tower',
    title: 'Stack Tower',
    description: 'Stack moving blocks perfectly and build the tallest futuristic tower possible.',
    category: 'Arcade',
    difficulty: 'Easy',
    rating: 4.9,
    plays: '142.5K',
    image: 'images/games/stack-tower.jpg',
    url: 'games/stack-tower/index.html',
    isFeatured: true,
    isTrending: true,
    isNew: true,
    isPopular: true
  },
  {
    id: 'color-switch',
    title: 'Color Switch',
    description: 'Jump through colorful rotating obstacles while matching colors precision and timing.',
    category: 'Arcade',
    difficulty: 'Medium',
    rating: 4.8,
    plays: '98.2K',
    image: 'images/games/color-switch.jpg',
    url: 'games/color-switch/index.html',
    isFeatured: true,
    isTrending: true,
    isNew: false,
    isPopular: true
  },
  {
    id: 'zigzag',
    title: 'ZigZag',
    description: 'Stay on the endless 3D zigzag path, change directions instantly, and collect crystals.',
    category: 'Endless',
    difficulty: 'Hard',
    rating: 4.7,
    plays: '85.4K',
    image: 'images/games/zigzag.jpg',
    url: 'games/zigzag/index.html',
    isFeatured: false,
    isTrending: true,
    isNew: true,
    isPopular: true
  },
  {
    id: 'knife-hit',
    title: 'Knife Hit',
    description: 'Throw knives into rotating targets without hitting existing blades or obstacles.',
    category: 'Action',
    difficulty: 'Medium',
    rating: 4.9,
    plays: '110.8K',
    image: 'images/games/knife-hit.jpg',
    url: 'games/knife-hit/index.html',
    isFeatured: true,
    isTrending: true,
    isNew: false,
    isPopular: true
  },
  {
    id: 'helix-fall',
    title: 'Helix Fall',
    description: 'Rotate the spiral tower and guide the ball safely downward through platform gaps.',
    category: 'Arcade',
    difficulty: 'Easy',
    rating: 4.6,
    plays: '74.1K',
    image: 'images/games/helix-fall.jpg',
    url: 'games/helix-fall/index.html',
    isFeatured: false,
    isTrending: true,
    isNew: true,
    isPopular: false
  },
  {
    id: 'rope-swing',
    title: 'Rope Swing',
    description: 'Swing between floating anchor points, test your physics timing, and travel as far as possible.',
    category: 'Physics',
    difficulty: 'Hard',
    rating: 4.8,
    plays: '63.9K',
    image: 'images/games/rope-swing.jpg',
    url: 'games/rope-swing/index.html',
    isFeatured: false,
    isTrending: true,
    isNew: true,
    isPopular: false
  }
];

// Available Categories Filter List
const categoriesList = [
  'All',
  'Arcade',
  'Endless',
  'Puzzle',
  'Physics',
  'Action',
  'Casual',
  'Strategy',
  'Racing'
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { gamesData, categoriesList };
}

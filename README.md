# ⚡ PlayVerse - Modern Hyper Casual Game Marketplace

**PlayVerse** is a modern, responsive, high-performance hyper-casual browser game marketplace web application inspired by platforms like Poki, CrazyGames, and GamePix.

---

## 🌟 Key Features

- **Dark Mode & Glassmorphism Design System**: Built with modern CSS variables, soft neon glow accents, rounded cards, micro-animations, and seamless dark/light mode toggle.
- **Dynamic Instant Search & Filtering**: Filter games by category (Arcade, Endless, Puzzle, Physics, Action, etc.) or search instantly as you type without page reloads.
- **3D Interactive Card Animations**: Custom mouseover 3D tilt effects, elevation shifts, glowing borders, and particle backdrop animations.
- **Infinite Trending Slider**: Smooth auto-scrolling hot games carousel with hover-pause functionality.
- **6 Built-in Playable HTML5 Mini-Games**:
  1. **Stack Tower** - 2D Canvas block stacking game with overhang trimming physics.
  2. **Color Switch** - Color-matching obstacle jumping arcade game.
  3. **ZigZag** - 3D pseudo-perspective endless turning path gem collector.
  4. **Knife Hit** - Rotating log knife throwing target action game.
  5. **Helix Fall** - Spiral helix tower rotation ball physics game.
  6. **Rope Swing** - Physics grapple swinging momentum game.

---

## 📁 Directory & File Architecture

```
playverse/
├── index.html                  # Main marketplace dashboard page
├── README.md                   # Project documentation & scalability guide
├── css/
│   └── style.css               # Design system, glassmorphism tokens & layout styles
├── js/
│   ├── gamesData.js            # Single source of truth JavaScript game dataset
│   ├── app.js                  # Core app renderer & section manager
│   ├── search.js               # Real-time search controller
│   ├── filter.js               # Category filter chip controller
│   └── animations.js           # 3D tilt, scroll reveals & ripple interactions
├── images/
│   └── games/                  # Game thumbnail cover graphics (4:3 ratio)
│       ├── stack-tower.jpg
│       ├── color-switch.jpg
│       ├── zigzag.jpg
│       ├── knife-hit.jpg
│       ├── helix-fall.jpg
│       └── rope-swing.jpg
└── games/                      # Self-contained playable mini-games
    ├── stack-tower/index.html
    ├── color-switch/index.html
    ├── zigzag/index.html
    ├── knife-hit/index.html
    ├── helix-fall/index.html
    └── rope-swing/index.html
```

---

## 🚀 How to Add a New Game in 3 Easy Steps

Adding new games to PlayVerse requires **zero backend setup** and **no complex HTML edits**:

1. **Add Game Artwork**: Save a 4:3 image for your game into `images/games/<game-id>.jpg`.
2. **Create Playable Page**: Create a folder `games/<game-id>/` containing an `index.html` with your HTML5 canvas or iframe game.
3. **Register in JS Array**: Open `js/gamesData.js` and add a new game object to the `gamesData` array:

```javascript
{
  id: 'cyber-runner',
  title: 'Cyber Runner',
  description: 'Dodge obstacles in a neon cyber city endless runner.',
  category: 'Endless',
  difficulty: 'Medium',
  rating: 4.9,
  plays: '52.1K',
  image: 'images/games/cyber-runner.jpg',
  url: 'games/cyber-runner/index.html',
  isFeatured: true,
  isTrending: true,
  isNew: true,
  isPopular: false
}
```

The home page grid, category filters, search index, and trending sections will **automatically update** across the entire website!

---

## 🌐 Running Locally

Open `index.html` directly in any standard web browser or serve it using any HTTP local server (e.g. `npx serve`, VS Code Live Server, or `python -m http.server`).

---

## 📜 License & Credits

© 2026 PlayVerse. Built with pure HTML5, CSS3, and Vanilla JavaScript.

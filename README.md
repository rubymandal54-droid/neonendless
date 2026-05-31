# Neon Endless - 3-Lane Runner Game

A high-performance, cross-platform 3-lane endless runner game with original gameplay, worlds, characters, and cosmetics.

## 🎮 Features

### Gameplay
- **3-Lane Running Mechanic**: Dynamic left/right lane switching with smooth transitions
- **Obstacle Variety**: Walls, barriers, moving hazards, and environmental obstacles
- **Power-ups**: Coin Magnet, Score Booster, Shield, Double Coins, Hoverboard, Slow Motion, Mystery Box
- **Collectibles**: Coins, gems, and special tokens
- **Progressive Difficulty**: Dynamic speed scaling and obstacle density increases

### Worlds (9 Unique Themes)
1. 🌴 **Tropical Jungle** - Lush vegetation, exotic creatures, vibrant colors
2. 🤖 **Cyber City** - Neon lights, futuristic buildings, tech obstacles
3. 🏜️ **Desert Ruins** - Ancient temples, sand storms, mysterious artifacts
4. ❄️ **Snow Mountains** - Icy peaks, avalanches, winter wonderland
5. 🌋 **Lava Kingdom** - Volcanic terrain, lava flows, fire effects
6. ☁️ **Sky Islands** - Floating platforms, clouds, sky creatures
7. 🌊 **Underwater City** - Aquatic environments, coral reefs, sea life
8. 🚀 **Space Colony** - Alien planets, zero gravity, sci-fi elements
9. 🎉 **Festival World** - Colorful celebrations, party atmosphere, festive obstacles

### Content
- **Characters**: Dozens of unique, unlockable characters with distinct personalities
- **Skins**: Hundreds of cosmetic variations for each character
- **Cosmetics**: Pets, hoverboards, trails, emotes, and visual effects
- **Fairness**: All cosmetics are purely visual; no pay-to-win mechanics

### Progression System
- **Level System**: Experience-based progression with milestone rewards
- **Mission System**: Daily missions, weekly challenges, and seasonal events
- **Battle Pass**: Premium seasonal progression track
- **Leaderboards**: Global rankings and friend competitions
- **Cloud Save**: Cross-device progress synchronization
- **Achievements**: Extensive achievement system with rewards

### Platform Support
- ✅ **Android** (Native performance with Cordova)
- ✅ **iOS** (Native performance with Cordova)
- ✅ **Windows** (Desktop app)
- ✅ **macOS** (Desktop app)
- ✅ **Web Browsers** (Modern browsers with PWA support)

## 🚀 Performance Targets

- **Mobile**: 60-120 FPS on capable devices
- **Memory**: Optimized for low-end devices (2GB RAM)
- **Load Time**: < 3 seconds on 4G connection
- **Responsive UI**: Adapts to any screen size and aspect ratio (from 3:4 to 21:9)
- **Immersive Mode**: Full-screen edge-to-edge gameplay on mobile
- **Touch Response**: < 100ms input latency

## 🛠️ Tech Stack

| Component | Technology |
|-----------|------------|
| **Rendering** | Pixi.js 8.0 (WebGL) |
| **Physics** | Custom optimized collision + Matter.js |
| **Animation** | GSAP 3.12 |
| **State** | Custom game state system |
| **Persistence** | Firebase + IndexedDB |
| **Build** | Webpack 5 with code splitting |
| **Language** | TypeScript 5.0 |
| **Mobile** | Apache Cordova |
| **Testing** | Jest + integration tests |

## 📦 Project Structure

```
neonendless/
├── public/
│   ├── index.html              # Main HTML file
│   ├── manifest.json           # PWA manifest
│   └── assets/                 # Images, sounds, etc.
├── src/
│   ├── index.ts               # Entry point
│   ├── core/
│   │   ├── Game.ts            # Main game class
│   │   ├── GameState.ts       # Global game state
│   │   ├── InputManager.ts    # Input handling
│   │   └── EventEmitter.ts    # Event system
│   ├── gameplay/
│   │   ├── Player.ts          # Player character
│   │   ├── Lane.ts            # Lane management
│   │   ├── Obstacle.ts        # Obstacle system
│   │   ├── Collectible.ts     # Coins & gems
│   │   └── GameplayLoop.ts    # Main game loop
│   ├── rendering/
│   │   ├── GameRenderer.ts    # Pixi.js renderer
│   │   ├── Camera.ts          # Camera system
│   │   └── ParticleSystem.ts  # Particle effects
│   ├── ui/
│   │   ├── HUD.ts             # In-game UI
│   │   ├── Menu.ts            # Main menu
│   │   └── Settings.ts        # Settings screen
│   ├── audio/
│   │   ├── AudioManager.ts    # Music & SFX
│   │   └── AdaptiveAudio.ts   # Dynamic music
│   ├── data/
│   │   ├── SaveManager.ts     # Local/Cloud saves
│   │   ├── Leaderboards.ts    # Ranking system
│   │   └── Analytics.ts       # Event tracking
│   ├── content/
│   │   ├── Characters.ts      # Character data
│   │   ├── Skins.ts           # Cosmetics
│   │   └── Maps.ts            # World data
│   ├── procedural/
│   │   ├── ChunkGenerator.ts  # Level generation
│   │   └── ObstacleSpawner.ts # Obstacle spawning
│   ├── platforms/
│   │   ├── Platform.ts        # Platform types
│   │   └── PlatformDetector.ts# Platform detection
│   ├── optimization/
│   │   ├── ObjectPool.ts      # Object pooling
│   │   ├── LOD.ts             # Level of detail
│   │   └── PerformanceMonitor.ts
│   └── accessibility/
│       ├── ColorblindMode.ts  # Colorblind support
│       └── TextToSpeech.ts    # Audio narration
├── tests/
├── package.json
├── tsconfig.json
├── webpack.config.js
└── README.md
```

## 🎯 Getting Started

### Prerequisites
- **Node.js**: >= 18.0.0
- **npm**: >= 9.0.0
- **Git**: Latest version

### Installation

```bash
# Clone the repository
git clone https://github.com/rubymandal54-droid/neonendless.git
cd neonendless

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Development

```bash
# Start dev server (opens at http://localhost:8080)
npm run dev

# Run tests
npm test

# Type checking
npm run type-check

# Linting
npm run lint

# Format code
npm run format
```

## 📱 Mobile Deployment

### Android
```bash
# Setup Android environment first
npm run build:mobile
npm run start:android
```

### iOS
```bash
# Setup iOS environment first (macOS only)
npm run build:mobile
npm run start:ios
```

## 🎨 Visual Design

- **Art Style**: Vibrant, colorful, cartoon aesthetic
- **Lighting**: Dynamic lighting with environment-specific effects
- **Particles**: Rich particle systems for impacts, coins, power-ups
- **Weather**: Dynamic weather systems (rain, snow, dust)
- **Day/Night**: Time-of-day visual cycles
- **Animations**: Smooth 60+ FPS character and object animations
- **UI Scaling**: Fully responsive and adaptive to any screen

## 🎵 Audio Design

- **Music**: Energetic, adaptive soundtrack that intensifies with gameplay
- **SFX**: Responsive sound effects for all player actions
- **Dynamic Audio**: Intensity-based soundtrack adjustments
- **3D Audio**: Spatial audio for immersive experience
- **Accessibility**: Optional audio descriptions

## 💾 Save System

- **Local Storage**: IndexedDB for offline progress
- **Cloud Sync**: Firebase integration for cross-device saves
- **Auto-save**: Automatic progress saving every 30 seconds
- **Conflict Resolution**: Latest timestamp wins
- **Offline Rewards**: Accumulated offline progress bonus

## ⚙️ Performance Optimization

- **Object Pooling**: Reusable object instances for obstacles and collectibles
- **Chunk-Based Generation**: Procedural level generation in segments
- **LOD System**: Level-of-detail rendering for distant objects
- **Asset Streaming**: Dynamic asset loading based on current scene
- **Memory Management**: Automatic garbage collection and cleanup
- **WebGL Batching**: Optimized rendering pipeline
- **Code Splitting**: Lazy-loaded chunks for faster initial load

## 🎮 Input Methods

### Mobile (Touch)
- **Swipe Left**: Move to left lane
- **Swipe Right**: Move to right lane
- **Swipe Up**: Jump
- **Swipe Down**: Slide
- **Double Tap**: Power-up activation (if available)

### Desktop (Keyboard)
- **Arrow Left/Right**: Lane switching
- **Space/W**: Jump
- **S/Down Arrow**: Slide
- **P**: Pause/Resume
- **M**: Mute/Unmute

### Controller (Gamepad)
- **D-Pad Left/Right**: Lane switching
- **A Button**: Jump
- **B Button**: Slide
- **Start**: Pause/Resume

## ♿ Accessibility

- **Colorblind Modes**: Deuteranopia, Protanopia, Tritanopia
- **Text Size**: Adjustable UI text scaling (75% - 200%)
- **High Contrast**: Optional high-contrast mode
- **Text-to-Speech**: Narration for menus and notifications
- **Screen Reader Support**: Full accessibility tree
- **Haptic Feedback**: Vibration settings for mobile devices

## 📊 Analytics & Telemetry

- Session tracking
- Event logging (coins collected, obstacles hit, power-ups used)
- Progression tracking
- Session duration and retention metrics
- Device and platform metrics
- Performance monitoring
- Crash reporting

## 🔒 Security

- Client-side input validation
- Server-side save validation
- Anti-cheat checks (velocity caps, impossible achievements)
- Encrypted cloud saves
- Rate limiting on API calls
- XSS protection
- CSRF tokens for sensitive operations

## 📄 License

MIT License - See LICENSE file for details

## 🤝 Contributing

See [CONTRIBUTING.md](docs/CONTRIBUTING.md) for guidelines

## 📞 Support

For issues and questions, please open a GitHub issue at:
https://github.com/rubymandal54-droid/neonendless/issues

## 🎯 Roadmap

- [ ] Core gameplay loop (v1.0)
- [ ] All 9 world themes (v1.1)
- [ ] Character system (v1.2)
- [ ] Cosmetics shop (v1.3)
- [ ] Multiplayer (v1.4)
- [ ] Seasonal events (v1.5)
- [ ] Mobile optimization (v1.6)
- [ ] Console ports (v2.0)

---

**Made with ❤️ for endless fun!**

*Last Updated: 2026-05-31*

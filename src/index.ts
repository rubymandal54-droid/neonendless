import { Game } from './core/Game';
import { PlatformDetector } from './platforms/PlatformDetector';
import { PerformanceMonitor } from './optimization/PerformanceMonitor';

// Initialize performance monitoring
const performanceMonitor = new PerformanceMonitor();
performanceMonitor.start();

// Detect platform
const platform = PlatformDetector.detect();
console.log(`🎮 Running on platform: ${platform}`);

// Setup game container
const gameContainer = document.getElementById('game-container');
if (!gameContainer) {
    throw new Error('❌ Game container not found');
}

// Initialize and start the game
const game = new Game(gameContainer, platform);

// Handle visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        game.pause();
        console.log('⏸️ Game paused (page hidden)');
    } else {
        game.resume();
        console.log('▶️ Game resumed');
    }
});

// Handle window resize
window.addEventListener('resize', () => {
    game.handleResize();
});

// Prevent context menu on right-click (mobile optimization)
if (PlatformDetector.isMobile()) {
    document.addEventListener('contextmenu', (e) => e.preventDefault());
}

// Start the game
game.start();
console.log('✅ Neon Endless started successfully!');

// Export for debugging
if (process.env.NODE_ENV === 'development') {
    (window as any).game = game;
    (window as any).perfMonitor = performanceMonitor;
    console.log('🐛 Debug mode enabled. Access via window.game and window.perfMonitor');
}

// Service Worker for PWA
if ('serviceWorker' in navigator && PlatformDetector.isPWA()) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((reg) => console.log('✅ Service Worker registered'))
            .catch((err) => console.error('❌ Service Worker registration failed:', err));
    });
}

// Request fullscreen on mobile
if (PlatformDetector.isMobile() && document.documentElement.requestFullscreen) {
    document.documentElement.requestFullscreen().catch(err => {
        console.warn('⚠️ Fullscreen request denied:', err);
    });
}

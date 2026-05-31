import { Application } from 'pixi.js';
import { GameState } from './GameState';
import { InputManager } from './InputManager';
import { AudioManager } from '../audio/AudioManager';
import { GameRenderer } from '../rendering/GameRenderer';
import { GameplayLoop } from '../gameplay/GameplayLoop';
import { Platform } from '../platforms/Platform';
import { SaveManager } from '../data/SaveManager';

/**
 * Main game class - orchestrates all game systems
 * Handles initialization, game loop, and system coordination
 */
export class Game {
    private app: Application;
    private gameState: GameState;
    private inputManager: InputManager;
    private audioManager: AudioManager;
    private renderer: GameRenderer;
    private gameplayLoop: GameplayLoop;
    private saveManager: SaveManager;
    private isRunning = false;
    private isPaused = false;
    private lastFrameTime = 0;

    constructor(container: HTMLElement, private platform: Platform) {
        // Initialize Pixi.js application with high performance settings
        this.app = new Application({
            canvas: document.createElement('canvas'),
            resolution: window.devicePixelRatio,
            autoDensity: true,
            backgroundColor: 0x000000,
            antialias: true,
            depth: true,
            preserveDrawingBuffer: false,
            powerPreference: 'high-performance'
        });
        container.appendChild(this.app.canvas);

        // Initialize all game managers
        this.gameState = new GameState();
        this.inputManager = new InputManager(platform);
        this.audioManager = new AudioManager();
        this.saveManager = new SaveManager();
        this.renderer = new GameRenderer(this.app);
        this.gameplayLoop = new GameplayLoop(this.gameState, this.renderer);

        // Setup input listeners
        this.setupInputListeners();

        // Handle initial resize
        this.handleResize();

        console.log('✅ Game initialized successfully');
    }

    /**
     * Setup input event listeners
     */
    private setupInputListeners(): void {
        this.inputManager.on('input', (action: string) => {
            this.handlePlayerInput(action);
        });
    }

    /**
     * Handle player input actions
     */
    private handlePlayerInput(action: string): void {
        const player = this.gameState.getPlayer();

        switch (action) {
            case 'moveLeft':
                player.moveLane(-1);
                this.audioManager.playSound('lane-switch');
                break;
            case 'moveRight':
                player.moveLane(1);
                this.audioManager.playSound('lane-switch');
                break;
            case 'jump':
                player.jump();
                this.audioManager.playSound('jump');
                break;
            case 'slide':
                player.slide();
                this.audioManager.playSound('slide');
                break;
        }
    }

    /**
     * Start the game
     */
    public start(): void {
        if (this.isRunning) return;
        this.isRunning = true;
        this.isPaused = false;
        this.gameState.startRun();
        this.audioManager.playMusic('main-theme');
        this.startGameLoop();
        console.log('▶️ Game started');
    }

    /**
     * Pause the game
     */
    public pause(): void {
        if (!this.isRunning || this.isPaused) return;
        this.isPaused = true;
        this.gameState.setPaused(true);
        this.audioManager.pauseMusic();
        console.log('⏸️ Game paused');
    }

    /**
     * Resume the game
     */
    public resume(): void {
        if (!this.isRunning || !this.isPaused) return;
        this.isPaused = false;
        this.gameState.setPaused(false);
        this.audioManager.resumeMusic();
        console.log('▶️ Game resumed');
    }

    /**
     * End the current run and save progress
     */
    public endRun(): void {
        this.isRunning = false;
        this.gameState.endRun();
        this.audioManager.playSound('game-over');
        this.saveManager.saveProgress(this.gameState.getProgress());
        console.log('🏁 Run ended');
    }

    /**
     * Handle window resize with responsive scaling
     */
    public handleResize(): void {
        const width = window.innerWidth;
        const height = window.innerHeight;

        this.app.renderer.resize(width, height);
        this.renderer.updateCamera(width, height);
        this.gameState.setScreenSize(width, height);

        console.log(`📏 Resized to ${width}x${height}`);
    }

    /**
     * Main game loop - runs at optimal frame rate
     */
    private startGameLoop(): void {
        let frameCount = 0;
        let fpsUpdateTime = 0;

        const gameLoop = (currentTime: DOMHighResTimeStamp) => {
            if (this.lastFrameTime === 0) this.lastFrameTime = currentTime;

            const deltaTime = Math.min((currentTime - this.lastFrameTime) / 1000, 0.05);
            this.lastFrameTime = currentTime;
            frameCount++;

            // Update FPS counter every second
            if (currentTime - fpsUpdateTime > 1000) {
                this.gameState.setFPS(frameCount);
                frameCount = 0;
                fpsUpdateTime = currentTime;
            }

            // Update game systems
            if (!this.isPaused) {
                this.inputManager.update(deltaTime);
                this.gameplayLoop.update(this.gameState, deltaTime);
                this.audioManager.update(this.gameState);
                this.gameState.update(deltaTime);
            }

            // Render the game
            this.renderer.render(this.gameState);

            // Continue game loop
            if (this.isRunning) {
                requestAnimationFrame(gameLoop);
            }
        };

        requestAnimationFrame(gameLoop);
    }

    /**
     * Get current game state
     */
    public getGameState(): GameState {
        return this.gameState;
    }

    /**
     * Get Pixi application
     */
    public getApp(): Application {
        return this.app;
    }
}

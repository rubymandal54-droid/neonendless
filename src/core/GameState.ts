import { Player } from '../gameplay/Player';
import { Lane } from '../gameplay/Lane';

/**
 * Manages the complete game state
 * Tracks score, coins, difficulty, and all game metrics
 */
export class GameState {
    private player: Player;
    private lanes: Lane[] = [];
    private score = 0;
    private coins = 0;
    private distance = 0;
    private level = 1;
    private speed = 1.0;
    private isPaused = false;
    private screenWidth = window.innerWidth;
    private screenHeight = window.innerHeight;
    private fps = 60;
    private gameTime = 0;
    private isRunning = false;
    private worldTheme = 'tropical-jungle';
    private highScore = 0;
    private coinsCollected = 0;
    private obstaclesHit = 0;

    constructor() {
        this.player = new Player();
        this.initializeLanes();
    }

    /**
     * Initialize 3 lanes
     */
    private initializeLanes(): void {
        for (let i = 0; i < 3; i++) {
            this.lanes.push(new Lane(i, i * 100));
        }
    }

    /**
     * Start a new run
     */
    public startRun(): void {
        this.isRunning = true;
        this.score = 0;
        this.coins = 0;
        this.distance = 0;
        this.level = 1;
        this.speed = 1.0;
        this.gameTime = 0;
        this.coinsCollected = 0;
        this.obstaclesHit = 0;
        this.player.reset();
    }

    /**
     * End the current run
     */
    public endRun(): void {
        this.isRunning = false;
        if (this.score > this.highScore) {
            this.highScore = this.score;
        }
    }

    /**
     * Update game state (called every frame)
     */
    public update(deltaTime: number): void {
        if (!this.isRunning || this.isPaused) return;

        this.gameTime += deltaTime;
        this.distance += this.speed * deltaTime * 10;

        // Increase difficulty every 1000 distance units
        const currentLevel = Math.floor(this.distance / 1000) + 1;
        if (currentLevel > this.level) {
            this.increaseDifficulty();
        }
    }

    /**
     * Increase game difficulty
     */
    private increaseDifficulty(): void {
        this.speed = Math.min(this.speed * 1.05, 3.0); // Cap at 3.0x speed
        this.level += 1;
        console.log(`📈 Level up! Level: ${this.level}, Speed: ${this.speed.toFixed(2)}x`);
    }

    /**
     * Register obstacle hit
     */
    public registerObstacleHit(): void {
        this.obstaclesHit++;
    }

    /**
     * Register coin collected
     */
    public registerCoinCollected(): void {
        this.coinsCollected++;
    }

    // ========== GETTERS AND SETTERS ==========

    public getPlayer(): Player { return this.player; }
    public getLanes(): Lane[] { return this.lanes; }
    
    public getScore(): number { return this.score; }
    public setScore(score: number): void { this.score = score; }
    public addScore(points: number): void { this.score += points; }
    
    public getCoins(): number { return this.coins; }
    public addCoins(amount: number): void { this.coins += amount; }
    
    public getDistance(): number { return this.distance; }
    public getLevel(): number { return this.level; }
    public getSpeed(): number { return this.speed; }
    public getGameTime(): number { return this.gameTime; }
    
    public setPaused(paused: boolean): void { this.isPaused = paused; }
    public isPausedState(): boolean { return this.isPaused; }
    
    public setScreenSize(width: number, height: number): void {
        this.screenWidth = width;
        this.screenHeight = height;
    }
    public getScreenSize(): { width: number; height: number } {
        return { width: this.screenWidth, height: this.screenHeight };
    }
    
    public setFPS(fps: number): void { this.fps = fps; }
    public getFPS(): number { return this.fps; }
    
    public getWorldTheme(): string { return this.worldTheme; }
    public setWorldTheme(theme: string): void { this.worldTheme = theme; }
    
    public getHighScore(): number { return this.highScore; }
    
    public getProgress() {
        return {
            score: this.score,
            highScore: this.highScore,
            coins: this.coins,
            distance: this.distance,
            level: this.level,
            gameTime: this.gameTime,
            coinsCollected: this.coinsCollected,
            obstaclesHit: this.obstaclesHit
        };
    }
}

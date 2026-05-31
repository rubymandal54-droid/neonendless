import { GameState } from '../core/GameState';
import { GameRenderer } from '../rendering/GameRenderer';

/**
 * Main gameplay loop - handles game logic updates
 * Spawns obstacles and collectibles, handles collisions
 */
export class GameplayLoop {
    private obstacleSpawnTimer = 0;
    private collectibleSpawnTimer = 0;
    private obstacleSpawnRate = 0.6; // seconds
    private collectibleSpawnRate = 0.4; // seconds

    constructor(private gameState: GameState, private renderer: GameRenderer) {}

    /**
     * Main update function (called every frame)
     */
    public update(gameState: GameState, deltaTime: number): void {
        const player = gameState.getPlayer();
        const lanes = gameState.getLanes();
        const speed = gameState.getSpeed();

        // Update player physics
        player.update(deltaTime);

        // Update lanes
        lanes.forEach(lane => {
            lane.update(deltaTime, speed);
        });

        // Spawn obstacles
        this.obstacleSpawnTimer += deltaTime;
        if (this.obstacleSpawnTimer > this.obstacleSpawnRate) {
            this.spawnObstacle(gameState);
            this.obstacleSpawnTimer = 0;
        }

        // Spawn collectibles
        this.collectibleSpawnTimer += deltaTime;
        if (this.collectibleSpawnTimer > this.collectibleSpawnRate) {
            this.spawnCollectible(gameState);
            this.collectibleSpawnTimer = 0;
        }

        // Check collisions
        this.checkCollisions(gameState);
    }

    /**
     * Spawn obstacle at random lane
     */
    private spawnObstacle(gameState: GameState): void {
        const lanes = gameState.getLanes();
        const randomLane = Math.floor(Math.random() * 3);
        const laneWidth = lanes[randomLane].width;
        const laneX = lanes[randomLane].x;

        const obstacle = {
            x: laneX + laneWidth / 4,
            y: -50,
            width: laneWidth / 2,
            height: 50,
            type: 'wall'
        };
        lanes[randomLane].addObstacle(obstacle);
    }

    /**
     * Spawn collectible at random lane
     */
    private spawnCollectible(gameState: GameState): void {
        const lanes = gameState.getLanes();
        const randomLane = Math.floor(Math.random() * 3);
        const laneWidth = lanes[randomLane].width;
        const laneX = lanes[randomLane].x;

        const collectible = {
            x: laneX + laneWidth / 2 - 15,
            y: -30,
            width: 30,
            height: 30,
            type: Math.random() > 0.8 ? 'gem' : 'coin',
            collected: false
        };
        lanes[randomLane].addCollectible(collectible);
    }

    /**
     * Check and handle collisions
     */
    private checkCollisions(gameState: GameState): void {
        const player = gameState.getPlayer();
        const lanes = gameState.getLanes();
        const playerLane = lanes[player.lane];

        const playerWidth = 40;
        const playerHeight = player.isSliding ? 30 : 60;
        const playerX = playerLane.x + playerLane.width / 2 - playerWidth / 2;
        const playerY = 500 + player.y * 100;

        // Check obstacle collisions
        playerLane.obstacles.forEach(obstacle => {
            if (this.isColliding(
                playerX, playerY, playerWidth, playerHeight,
                obstacle.x, obstacle.y, obstacle.width, obstacle.height
            ) && !player.isJumping && !player.isSliding) {
                player.takeDamage(10);
                gameState.addScore(-100);
                gameState.registerObstacleHit();
                
                if (!player.isAlive()) {
                    gameState.endRun();
                }
            }
        });

        // Check collectible collisions
        playerLane.collectibles = playerLane.collectibles.filter(collectible => {
            if (this.isColliding(
                playerX, playerY, playerWidth, playerHeight,
                collectible.x, collectible.y, collectible.width, collectible.height
            ) && !collectible.collected) {
                collectible.collected = true;
                
                if (collectible.type === 'coin') {
                    gameState.addCoins(1 * player.coinMultiplier);
                    gameState.addScore(10 * player.scoreMultiplier);
                } else if (collectible.type === 'gem') {
                    gameState.addCoins(5 * player.coinMultiplier);
                    gameState.addScore(50 * player.scoreMultiplier);
                }
                
                gameState.registerCoinCollected();
                return false;
            }
            return true;
        });
    }

    /**
     * Simple AABB collision detection
     */
    private isColliding(
        x1: number, y1: number, w1: number, h1: number,
        x2: number, y2: number, w2: number, h2: number
    ): boolean {
        return (
            x1 < x2 + w2 &&
            x1 + w1 > x2 &&
            y1 < y2 + h2 &&
            y1 + h1 > y2
        );
    }
}

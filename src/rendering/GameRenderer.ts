import { Application, Container, Graphics, Text, TextStyle } from 'pixi.js';
import { GameState } from '../core/GameState';

/**
 * Main rendering system using Pixi.js
 * Renders all game objects and UI
 */
export class GameRenderer {
    private stage: Container;
    private gameplayLayer: Container;
    private uiLayer: Container;
    private camera = { x: 0, y: 0, zoom: 1 };

    // Colors for rendering
    private colors = {
        playerNeon: 0xFF6B9D,
        obstacleRed: 0xFF3333,
        coinYellow: 0xFFFF00,
        gemGreen: 0x00FF00,
        laneGray: 0x444444
    };

    constructor(private app: Application) {
        this.stage = app.stage;
        this.gameplayLayer = new Container();
        this.uiLayer = new Container();
        this.stage.addChild(this.gameplayLayer);
        this.stage.addChild(this.uiLayer);
    }

    /**
     * Render entire frame
     */
    public render(gameState: GameState): void {
        this.gameplayLayer.removeChildren();
        this.uiLayer.removeChildren();

        // Render gameplay
        this.renderLanes(gameState);
        this.renderObstacles(gameState);
        this.renderCollectibles(gameState);
        this.renderPlayer(gameState);

        // Render UI
        this.renderHUD(gameState);
    }

    /**
     * Render player character
     */
    private renderPlayer(gameState: GameState): void {
        const player = gameState.getPlayer();
        const lanes = gameState.getLanes();
        const laneWidth = lanes[0].width;
        const laneX = lanes[player.lane].x;

        const playerGraphic = new Graphics();
        playerGraphic.beginFill(this.colors.playerNeon);
        playerGraphic.drawRect(
            laneX + laneWidth / 4,
            500 + player.y * 100,
            laneWidth / 2,
            player.isSliding ? 30 : 60
        );
        playerGraphic.endFill();
        playerGraphic.alpha = player.getSlideOpacity();
        this.gameplayLayer.addChild(playerGraphic);
    }

    /**
     * Render lane boundaries
     */
    private renderLanes(gameState: GameState): void {
        const lanes = gameState.getLanes();
        for (let i = 0; i < lanes.length; i++) {
            const lane = lanes[i];
            const laneGraphic = new Graphics();
            laneGraphic.lineStyle(2, this.colors.laneGray);
            laneGraphic.drawRect(lane.x, 0, lane.width, 800);
            this.gameplayLayer.addChild(laneGraphic);
        }
    }

    /**
     * Render obstacles
     */
    private renderObstacles(gameState: GameState): void {
        const lanes = gameState.getLanes();
        lanes.forEach(lane => {
            lane.obstacles.forEach(obstacle => {
                const obsGraphic = new Graphics();
                obsGraphic.beginFill(this.colors.obstacleRed);
                obsGraphic.drawRect(
                    obstacle.x,
                    obstacle.y,
                    obstacle.width,
                    obstacle.height
                );
                obsGraphic.endFill();
                this.gameplayLayer.addChild(obsGraphic);
            });
        });
    }

    /**
     * Render collectibles (coins and gems)
     */
    private renderCollectibles(gameState: GameState): void {
        const lanes = gameState.getLanes();
        lanes.forEach(lane => {
            lane.collectibles.forEach(collectible => {
                const collGraphic = new Graphics();
                collGraphic.beginFill(
                    collectible.type === 'gem' ? this.colors.gemGreen : this.colors.coinYellow
                );
                collGraphic.drawCircle(
                    collectible.x + collectible.width / 2,
                    collectible.y + collectible.height / 2,
                    collectible.width / 2
                );
                collGraphic.endFill();
                this.gameplayLayer.addChild(collGraphic);
            });
        });
    }

    /**
     * Render heads-up display (HUD)
     */
    private renderHUD(gameState: GameState): void {
        const textStyle = new TextStyle({
            fontFamily: 'Arial',
            fontSize: 24,
            fill: 0xFFFFFF,
            fontWeight: 'bold'
        });

        // Score
        const scoreText = new Text(`Score: ${Math.floor(gameState.getScore())}`, textStyle);
        scoreText.x = 10;
        scoreText.y = 10;
        this.uiLayer.addChild(scoreText);

        // Coins
        const coinsText = new Text(`Coins: ${gameState.getCoins()}`, textStyle);
        coinsText.x = 10;
        coinsText.y = 40;
        this.uiLayer.addChild(coinsText);

        // Level
        const levelText = new Text(`Level: ${gameState.getLevel()}`, textStyle);
        levelText.x = 10;
        levelText.y = 70;
        this.uiLayer.addChild(levelText);

        // FPS
        const fpsText = new Text(`FPS: ${gameState.getFPS()}`, textStyle);
        fpsText.x = this.app.canvas.width - 120;
        fpsText.y = 10;
        this.uiLayer.addChild(fpsText);

        // Distance
        const distanceText = new Text(`Distance: ${Math.floor(gameState.getDistance())}m`, textStyle);
        distanceText.x = 10;
        distanceText.y = 100;
        this.uiLayer.addChild(distanceText);
    }

    /**
     * Update camera position and zoom
     */
    public updateCamera(width: number, height: number): void {
        this.camera.x = width / 2;
        this.camera.y = height / 2;
        this.camera.zoom = Math.min(width / 300, height / 800);
    }
}

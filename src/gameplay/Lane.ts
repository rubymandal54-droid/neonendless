/**
 * Represents a single lane in the game
 * Manages obstacles and collectibles in that lane
 */
export class Lane {
    public id: number;
    public x: number;
    public width: number = 100;
    public obstacles: any[] = [];
    public collectibles: any[] = [];

    constructor(id: number, x: number = 0) {
        this.id = id;
        this.x = x;
    }

    /**
     * Add obstacle to lane
     */
    public addObstacle(obstacle: any): void {
        this.obstacles.push(obstacle);
    }

    /**
     * Remove obstacle from lane
     */
    public removeObstacle(obstacle: any): void {
        const index = this.obstacles.indexOf(obstacle);
        if (index > -1) {
            this.obstacles.splice(index, 1);
        }
    }

    /**
     * Add collectible to lane
     */
    public addCollectible(collectible: any): void {
        this.collectibles.push(collectible);
    }

    /**
     * Remove collectible from lane
     */
    public removeCollectible(collectible: any): void {
        const index = this.collectibles.indexOf(collectible);
        if (index > -1) {
            this.collectibles.splice(index, 1);
        }
    }

    /**
     * Update lane (move obstacles and collectibles down)
     */
    public update(deltaTime: number, speed: number): void {
        // Update obstacle positions
        this.obstacles = this.obstacles.filter(obstacle => {
            obstacle.y += speed * deltaTime * 100;
            return obstacle.y < 1000; // Remove if off-screen
        });

        // Update collectible positions
        this.collectibles = this.collectibles.filter(collectible => {
            collectible.y += speed * deltaTime * 100;
            return collectible.y < 1000; // Remove if off-screen
        });
    }
}

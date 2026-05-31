/**
 * Represents the player character
 * Handles movement, jumping, sliding, and power-ups
 */
export class Player {
    public x = 0;
    public y = 0;
    public lane = 1; // 0, 1, or 2 (left, middle, right)
    public isJumping = false;
    public isSliding = false;
    public jumpVelocity = 0;
    public slideTimer = 0;
    public health = 100;
    public activePowerUps: string[] = [];
    public coinMultiplier = 1;
    public scoreMultiplier = 1;

    private jumpPower = 15;
    private slideHeight = 0.5;
    private slideDuration = 0.5;
    private gravity = 25;

    constructor() {
        this.reset();
    }

    /**
     * Reset player to initial state
     */
    public reset(): void {
        this.x = 0;
        this.y = 0;
        this.lane = 1;
        this.isJumping = false;
        this.isSliding = false;
        this.jumpVelocity = 0;
        this.slideTimer = 0;
        this.health = 100;
        this.activePowerUps = [];
        this.coinMultiplier = 1;
        this.scoreMultiplier = 1;
    }

    /**
     * Make player jump
     */
    public jump(): void {
        if (!this.isJumping && !this.isSliding) {
            this.isJumping = true;
            this.jumpVelocity = this.jumpPower;
        }
    }

    /**
     * Make player slide
     */
    public slide(): void {
        if (!this.isSliding && !this.isJumping) {
            this.isSliding = true;
            this.slideTimer = this.slideDuration;
        }
    }

    /**
     * Move player to adjacent lane
     */
    public moveLane(direction: number): void {
        const newLane = this.lane + direction;
        if (newLane >= 0 && newLane <= 2) {
            this.lane = newLane;
        }
    }

    /**
     * Update player physics (called every frame)
     */
    public update(deltaTime: number): void {
        // Update jumping
        if (this.isJumping) {
            this.jumpVelocity -= this.gravity * deltaTime;
            this.y += this.jumpVelocity * deltaTime;

            if (this.y <= 0) {
                this.y = 0;
                this.isJumping = false;
                this.jumpVelocity = 0;
            }
        }

        // Update sliding
        if (this.isSliding) {
            this.slideTimer -= deltaTime;
            if (this.slideTimer <= 0) {
                this.isSliding = false;
                this.slideTimer = 0;
            }
        }
    }

    /**
     * Add power-up effect
     */
    public addPowerUp(type: string, duration: number = 10): void {
        this.activePowerUps.push(type);

        switch (type) {
            case 'coinMagnet':
                this.coinMultiplier = 2;
                break;
            case 'scoreBooster':
                this.scoreMultiplier = 2;
                break;
            case 'shield':
                this.health = 200;
                break;
            case 'doubleCoins':
                this.coinMultiplier = 3;
                break;
        }

        // Remove power-up after duration
        setTimeout(() => {
            this.removePowerUp(type);
        }, duration * 1000);
    }

    /**
     * Remove power-up effect
     */
    public removePowerUp(type: string): void {
        this.activePowerUps = this.activePowerUps.filter(p => p !== type);
        this.coinMultiplier = 1;
        this.scoreMultiplier = 1;
        this.health = 100;
    }

    /**
     * Take damage
     */
    public takeDamage(amount: number): void {
        this.health -= amount;
        if (this.health < 0) this.health = 0;
    }

    /**
     * Check if player is alive
     */
    public isAlive(): boolean {
        return this.health > 0;
    }

    /**
     * Get slide opacity (for visual effect)
     */
    public getSlideOpacity(): number {
        return this.isSliding ? this.slideHeight : 1;
    }
}

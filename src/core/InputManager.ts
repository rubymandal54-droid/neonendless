import { Platform } from '../platforms/Platform';
import { EventEmitter } from './EventEmitter';

export type InputAction = 'moveLeft' | 'moveRight' | 'jump' | 'slide';

/**
 * Manages all input methods: touch, keyboard, and gamepad
 * Provides unified input handling across all platforms
 */
export class InputManager extends EventEmitter {
    private touchStartX = 0;
    private touchStartY = 0;
    private keys: { [key: string]: boolean } = {};
    private gamepadConnected = false;
    private lastGamepadUpdate = 0;
    private gamepadUpdateInterval = 50; // ms

    constructor(private platform: Platform) {
        super();
        this.setupInput();
        console.log('✅ InputManager initialized');
    }

    /**
     * Setup all input event listeners
     */
    private setupInput(): void {
        // Touch events for mobile
        document.addEventListener('touchstart', (e) => this.onTouchStart(e), { passive: false });
        document.addEventListener('touchmove', (e) => this.onTouchMove(e), { passive: false });
        document.addEventListener('touchend', (e) => this.onTouchEnd(e), { passive: false });

        // Keyboard events for desktop
        document.addEventListener('keydown', (e) => this.onKeyDown(e));
        document.addEventListener('keyup', (e) => this.onKeyUp(e));

        // Gamepad events
        window.addEventListener('gamepadconnected', () => { 
            this.gamepadConnected = true;
            console.log('🎮 Gamepad connected');
        });
        window.addEventListener('gamepaddisconnected', () => { 
            this.gamepadConnected = false;
            console.log('🎮 Gamepad disconnected');
        });
    }

    /**
     * Handle touch start
     */
    private onTouchStart(e: TouchEvent): void {
        e.preventDefault();
        const touch = e.touches[0];
        this.touchStartX = touch.clientX;
        this.touchStartY = touch.clientY;
    }

    /**
     * Handle touch move (prevent default scrolling)
     */
    private onTouchMove(e: TouchEvent): void {
        e.preventDefault();
    }

    /**
     * Handle touch end (swipe detection)
     */
    private onTouchEnd(e: TouchEvent): void {
        e.preventDefault();
        if (e.touches.length > 0) return;

        const touch = e.changedTouches[0];
        const deltaX = touch.clientX - this.touchStartX;
        const deltaY = touch.clientY - this.touchStartY;
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

        // Minimum swipe distance
        if (distance < 50) return;

        // Determine swipe direction
        if (Math.abs(deltaX) > Math.abs(deltaY)) {
            // Horizontal swipe
            if (deltaX > 0) {
                this.emit('input', 'moveRight');
            } else {
                this.emit('input', 'moveLeft');
            }
        } else {
            // Vertical swipe
            if (deltaY > 0) {
                this.emit('input', 'slide');
            } else {
                this.emit('input', 'jump');
            }
        }
    }

    /**
     * Handle keyboard down
     */
    private onKeyDown(e: KeyboardEvent): void {
        if (this.keys[e.key]) return; // Ignore repeated key presses
        
        this.keys[e.key] = true;
        const action = this.getActionFromKey(e.key);
        if (action) this.emit('input', action);
    }

    /**
     * Handle keyboard up
     */
    private onKeyUp(e: KeyboardEvent): void {
        this.keys[e.key] = false;
    }

    /**
     * Map keyboard key to game action
     */
    private getActionFromKey(key: string): InputAction | null {
        switch (key.toLowerCase()) {
            case 'arrowleft':
                return 'moveLeft';
            case 'arrowright':
                return 'moveRight';
            case ' ':
            case 'w':
                return 'jump';
            case 's':
            case 'arrowdown':
                return 'slide';
            default:
                return null;
        }
    }

    /**
     * Update input (called every frame)
     */
    public update(deltaTime: number): void {
        // Update gamepad input at fixed intervals
        this.lastGamepadUpdate += deltaTime * 1000;
        if (this.lastGamepadUpdate >= this.gamepadUpdateInterval && this.gamepadConnected) {
            this.updateGamepadInput();
            this.lastGamepadUpdate = 0;
        }
    }

    /**
     * Update gamepad input
     */
    private updateGamepadInput(): void {
        const gamepads = navigator.getGamepads();
        for (let i = 0; i < gamepads.length; i++) {
            const gamepad = gamepads[i];
            if (!gamepad) continue;

            // D-Pad left/right
            if (gamepad.buttons[14]?.pressed) {
                this.emit('input', 'moveLeft');
            }
            if (gamepad.buttons[15]?.pressed) {
                this.emit('input', 'moveRight');
            }
            // A button - jump
            if (gamepad.buttons[0]?.pressed) {
                this.emit('input', 'jump');
            }
            // B button - slide
            if (gamepad.buttons[1]?.pressed) {
                this.emit('input', 'slide');
            }
        }
    }
}

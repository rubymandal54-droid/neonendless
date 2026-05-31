import { GameState } from '../core/GameState';

/**
 * Manages audio and music
 * Handles sound effects and adaptive music based on gameplay
 */
export class AudioManager {
    private musicVolume = 0.5;
    private sfxVolume = 0.7;
    private isMuted = false;
    private currentMusic: HTMLAudioElement | null = null;
    private audioContext: AudioContext | null = null;
    private lastIntensity = 0;

    constructor() {
        this.initAudioContext();
        console.log('✅ AudioManager initialized');
    }

    /**
     * Initialize Web Audio API context
     */
    private initAudioContext(): void {
        if (typeof window !== 'undefined' && 'AudioContext' in window) {
            try {
                this.audioContext = new (window as any).AudioContext();
            } catch (e) {
                console.warn('⚠️ AudioContext not available');
            }
        }
    }

    /**
     * Play sound effect
     */
    public playSound(soundName: string): void {
        if (this.isMuted) return;
        // Placeholder: actual sound loading would go here
        console.log(`🔊 Playing sound: ${soundName}`);
    }

    /**
     * Play background music
     */
    public playMusic(musicName: string): void {
        if (this.currentMusic) {
            this.currentMusic.pause();
        }
        // Placeholder: actual music loading would go here
        console.log(`🎵 Playing music: ${musicName}`);
    }

    /**
     * Pause music
     */
    public pauseMusic(): void {
        if (this.currentMusic) {
            this.currentMusic.pause();
        }
    }

    /**
     * Resume music
     */
    public resumeMusic(): void {
        if (this.currentMusic) {
            this.currentMusic.play();
        }
    }

    /**
     * Set music volume (0-1)
     */
    public setMusicVolume(volume: number): void {
        this.musicVolume = Math.max(0, Math.min(1, volume));
        if (this.currentMusic) {
            this.currentMusic.volume = this.musicVolume;
        }
    }

    /**
     * Set SFX volume (0-1)
     */
    public setSFXVolume(volume: number): void {
        this.sfxVolume = Math.max(0, Math.min(1, volume));
    }

    /**
     * Toggle mute
     */
    public setMuted(muted: boolean): void {
        this.isMuted = muted;
    }

    /**
     * Update audio based on game state
     * Adjust music intensity based on game speed
     */
    public update(gameState: GameState): void {
        const speed = gameState.getSpeed();
        const intensity = Math.min(speed / 3.0, 1.0); // Normalize to 0-1

        // If intensity changed significantly, adjust music
        if (Math.abs(intensity - this.lastIntensity) > 0.1) {
            this.lastIntensity = intensity;
            // Here we would adjust the music track or tempo
            console.log(`🎵 Audio intensity: ${(intensity * 100).toFixed(0)}%`);
        }
    }
}

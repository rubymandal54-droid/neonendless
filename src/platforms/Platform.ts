/**
 * Platform type definition
 */
export type Platform = 'android' | 'ios' | 'windows' | 'macos' | 'web';

/**
 * Platform capabilities
 */
export interface PlatformCapabilities {
    supportsVibration: boolean;
    supportsFullscreen: boolean;
    supportsOfflineMode: boolean;
    maxFPS: number;
    touchSupport: boolean;
    gamepadSupport: boolean;
}

/**
 * Get capabilities for a specific platform
 */
export const getPlatformCapabilities = (platform: Platform): PlatformCapabilities => {
    switch (platform) {
        case 'android':
            return {
                supportsVibration: true,
                supportsFullscreen: true,
                supportsOfflineMode: true,
                maxFPS: 120,
                touchSupport: true,
                gamepadSupport: true
            };
        case 'ios':
            return {
                supportsVibration: true,
                supportsFullscreen: true,
                supportsOfflineMode: true,
                maxFPS: 120,
                touchSupport: true,
                gamepadSupport: false
            };
        case 'windows':
        case 'macos':
            return {
                supportsVibration: false,
                supportsFullscreen: true,
                supportsOfflineMode: true,
                maxFPS: 144,
                touchSupport: false,
                gamepadSupport: true
            };
        case 'web':
        default:
            return {
                supportsVibration: true,
                supportsFullscreen: true,
                supportsOfflineMode: true,
                maxFPS: 60,
                touchSupport: true,
                gamepadSupport: true
            };
    }
};

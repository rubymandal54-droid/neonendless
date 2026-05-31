import { Platform } from './Platform';

/**
 * Detects the current platform and device type
 */
export class PlatformDetector {
    /**
     * Detect platform from user agent
     */
    public static detect(): Platform {
        if (typeof window === 'undefined') return 'web';

        const ua = navigator.userAgent.toLowerCase();

        if (/android/.test(ua)) return 'android';
        if (/iphone|ipad|ipod/.test(ua)) return 'ios';
        if (/windows|win32/.test(ua)) return 'windows';
        if (/macintosh|mac os x/.test(ua)) return 'macos';

        return 'web';
    }

    /**
     * Check if running on mobile
     */
    public static isMobile(): boolean {
        const platform = this.detect();
        return platform === 'android' || platform === 'ios';
    }

    /**
     * Check if running on desktop
     */
    public static isDesktop(): boolean {
        return !this.isMobile();
    }

    /**
     * Check if running as PWA
     */
    public static isPWA(): boolean {
        return window.matchMedia('(display-mode: standalone)').matches ||
               (window.navigator as any).standalone === true ||
               (window as any).navigator.standalone === true;
    }

    /**
     * Get device orientation
     */
    public static getOrientation(): 'portrait' | 'landscape' {
        return window.innerHeight > window.innerWidth ? 'portrait' : 'landscape';
    }

    /**
     * Check if device supports vibration
     */
    public static supportsVibration(): boolean {
        return !!navigator.vibrate || !!(window.navigator as any).webkitVibrate;
    }

    /**
     * Check if device supports fullscreen
     */
    public static supportsFullscreen(): boolean {
        return !!(document.fullscreenEnabled || 
                  (document as any).webkitFullscreenEnabled || 
                  (document as any).mozFullScreenEnabled);
    }
}

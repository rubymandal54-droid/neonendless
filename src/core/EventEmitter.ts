/**
 * Simple event emitter for game events
 * Used for input events, game events, etc.
 */
export class EventEmitter {
    private events: { [key: string]: Function[] } = {};

    /**
     * Register event listener
     */
    public on(eventName: string, callback: Function): void {
        if (!this.events[eventName]) {
            this.events[eventName] = [];
        }
        this.events[eventName].push(callback);
    }

    /**
     * Remove event listener
     */
    public off(eventName: string, callback: Function): void {
        if (!this.events[eventName]) return;
        this.events[eventName] = this.events[eventName].filter(cb => cb !== callback);
    }

    /**
     * Emit event
     */
    public emit(eventName: string, ...args: any[]): void {
        if (!this.events[eventName]) return;
        this.events[eventName].forEach(callback => callback(...args));
    }

    /**
     * Register one-time event listener
     */
    public once(eventName: string, callback: Function): void {
        const wrappedCallback = (...args: any[]) => {
            callback(...args);
            this.off(eventName, wrappedCallback);
        };
        this.on(eventName, wrappedCallback);
    }

    /**
     * Remove all listeners
     */
    public removeAllListeners(eventName?: string): void {
        if (eventName) {
            delete this.events[eventName];
        } else {
            this.events = {};
        }
    }
}

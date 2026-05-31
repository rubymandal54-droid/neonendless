/**
 * Monitors game performance metrics
 * Tracks FPS, memory usage, and render time
 */
export class PerformanceMonitor {
    private metrics = {
        fps: 0,
        memoryUsage: 0,
        renderTime: 0,
        updateTime: 0,
        averageFPS: 0
    };

    private frameCount = 0;
    private lastTime = 0;
    private fpsHistory: number[] = [];
    private readonly maxHistoryLength = 60;

    /**
     * Start performance monitoring
     */
    public start(): void {
        if ('performance' in window) {
            console.log('✅ Performance monitoring started');
            this.logDeviceInfo();
        }
    }

    /**
     * Log device information
     */
    private logDeviceInfo(): void {
        const ua = navigator.userAgent;
        const cores = (navigator as any).hardwareConcurrency || 'Unknown';
        const memory = (navigator as any).deviceMemory || 'Unknown';
        
        console.log(`📱 Device Info:`);
        console.log(`   Cores: ${cores}`);
        console.log(`   Memory: ${memory} GB`);
        console.log(`   Screen: ${window.innerWidth}x${window.innerHeight}`);
        console.log(`   DPR: ${window.devicePixelRatio}`);
    }

    /**
     * Update performance metrics (called every frame)
     */
    public update(): void {
        if ('performance' in window && 'memory' in (performance as any)) {
            const perfMemory = (performance as any).memory;
            this.metrics.memoryUsage = (perfMemory.usedJSHeapSize / 1048576).toFixed(2) as any;
        }
    }

    /**
     * Record frame time
     */
    public recordFrame(frameTime: number): void {
        this.frameCount++;
        this.fpsHistory.push(frameTime);
        
        if (this.fpsHistory.length > this.maxHistoryLength) {
            this.fpsHistory.shift();
        }

        this.metrics.averageFPS = Math.round(
            this.fpsHistory.reduce((a, b) => a + b, 0) / this.fpsHistory.length
        );
    }

    /**
     * Get performance metrics
     */
    public getMetrics() {
        return { ...this.metrics };
    }

    /**
     * Log metrics to console
     */
    public logMetrics(): void {
        console.log(`📊 Performance Metrics:`);
        console.log(`   FPS: ${this.metrics.fps}`);
        console.log(`   Avg FPS: ${this.metrics.averageFPS}`);
        console.log(`   Memory: ${this.metrics.memoryUsage} MB`);
        console.log(`   Render Time: ${this.metrics.renderTime.toFixed(2)} ms`);
        console.log(`   Update Time: ${this.metrics.updateTime.toFixed(2)} ms`);
    }
}

import type { CacheEntry } from './types.js';

export class Cache {
    #cache = new Map<string, CacheEntry<any>>();
    #reapIntervalId: NodeJS.Timeout | undefined = undefined;
    #interval: number;

    constructor(interval: number) {
        this.#interval = interval;
        this.startReapLoop();
    }

    public add<T>(key: string, val: T) {
        this.#cache.set(key, {
            createdAt: Date.now(),
            val,
        });
    }

    public get<T>(key: string): T | undefined {
        const entry = this.#cache.get(key);
        if (!entry) return undefined;
        return entry.val;
    }

    public stopReapLoop() {
        if (this.#reapIntervalId) {
            clearInterval(this.#reapIntervalId);
            this.#reapIntervalId = undefined;
        }
    }

    private reap() {
        const now = Date.now();
        this.#cache.forEach((entry, key) => {
            if (entry.createdAt < now - this.#interval) {
                this.#cache.delete(key);
            }
        });
    }

    private startReapLoop() {
        this.#reapIntervalId = setInterval(() => this.reap(), this.#interval);
    }
}

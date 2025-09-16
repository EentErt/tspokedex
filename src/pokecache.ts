type CacheEntry<T> = {
    createdAt: number;
    val: T;
}

export class Cache {
    #cache = new Map<string, CacheEntry<any>>();
    #reapIntervalId: NodeJS.Timeout | undefined;
    #interval: number;

    constructor(interval: number) {
        this.#interval = interval;
        this.#startReapLoop();
    }

    stopReapLoop() {
        clearInterval(this.#reapIntervalId);
        this.#reapIntervalId = undefined;
    }

    #startReapLoop() {
        this.#reapIntervalId = setInterval(() => this.#reap(), this.#interval);
    }

    #reap() {
        for (const key of this.#cache.keys()) {
            if (this.#cache.get(key)!.createdAt < Date.now() - this.#interval) {
                this.#cache.delete(key);
            }
        }
    }
    add<T>(key: string, val: T): void {
        this.#cache.set(key, { createdAt: Date.now(), val: val });
    }

    get<T>(key: string): T | undefined {
        if (this.#cache.has(key)) {
            return this.#cache.get(key)!.val as T;
        }
        return;
    }
}
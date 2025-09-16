export class Cache {
    #cache = new Map();
    #reapIntervalId;
    #interval;
    constructor(interval) {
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
            if (this.#cache.get(key).createdAt < Date.now() - this.#interval) {
                this.#cache.delete(key);
            }
        }
    }
    add(key, val) {
        this.#cache.set(key, { createdAt: Date.now(), val: val });
    }
    get(key) {
        if (this.#cache.has(key)) {
            return this.#cache.get(key).val;
        }
        return;
    }
}

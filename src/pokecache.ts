type CacheEntry<T> = {
    createdAt: number;
    val: T;
}

export class Cache {
    #cache = new Map<string, CacheEntry<any>>();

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
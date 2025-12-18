export interface CacheOptions {
  ttlMs?: number;
}

export interface CacheProvider {
  get<T>(key: string): T | undefined;
  set<T>(key: string, value: T, options?: CacheOptions): void;
  delete(key: string): void;
}

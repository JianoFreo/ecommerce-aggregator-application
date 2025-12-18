import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { CacheOptions, CacheProvider } from './cache.interface';

interface CachePayload {
  expiresAt: number;
  value: unknown;
}

@Injectable()
export class CacheService implements CacheProvider {
  private readonly store = new Map<string, CachePayload>();
  private readonly defaultTtl: number;

  constructor(config: ConfigService) {
    this.defaultTtl = config.get<number>('cache.ttlMs', 60000);
  }

  get<T>(key: string): T | undefined {
    const record = this.store.get(key);
    if (!record) return undefined;

    if (Date.now() > record.expiresAt) {
      this.store.delete(key);
      return undefined;
    }

    return record.value as T;
  }

  set<T>(key: string, value: T, options?: CacheOptions): void {
    const ttl = options?.ttlMs ?? this.defaultTtl;
    this.store.set(key, {
      expiresAt: Date.now() + ttl,
      value,
    });
  }

  delete(key: string): void {
    this.store.delete(key);
  }
}

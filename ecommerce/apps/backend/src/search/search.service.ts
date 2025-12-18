import { Injectable } from '@nestjs/common';
import { CacheService } from '../common/cache/cache.service';
import { IntegrationsService } from '../integrations/integrations.service';
import { SearchFilters, SearchResponse } from '@shared/schemas';

@Injectable()
export class SearchService {
  constructor(
    private readonly cache: CacheService,
    private readonly integrations: IntegrationsService,
  ) {}

  async search(filters: SearchFilters): Promise<SearchResponse> {
    const cacheKey = `search:${JSON.stringify(filters)}`;
    const cached = this.cache.get<SearchResponse>(cacheKey);
    if (cached) {
      return cached;
    }

    const items = await this.integrations.searchAcrossSources(filters);
    const response: SearchResponse = {
      items,
      total: items.length,
      nextCursor: null,
    };

    this.cache.set(cacheKey, response, { ttlMs: 15000 });
    return response;
  }
}

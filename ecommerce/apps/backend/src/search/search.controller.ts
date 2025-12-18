import { Controller, Get, Query } from '@nestjs/common';
import { SearchService } from './search.service';
import { ProductQueryDto } from '../products/dto/product-query.dto';

@Controller('search')
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Get()
  search(@Query() query: ProductQueryDto) {
    return this.searchService.search({
      q: query.q,
      category: query.category,
      limit: query.limit,
      sources: query.sources as any,
    });
  }
}

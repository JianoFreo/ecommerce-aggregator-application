import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppService {
  constructor(private readonly config: ConfigService) {}

  getHealth() {
    return {
      status: 'ok',
      time: new Date().toISOString(),
      environment: this.config.get<string>('app.nodeEnv'),
    };
  }
}

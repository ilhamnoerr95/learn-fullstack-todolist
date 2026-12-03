import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppConfigService {
  constructor(private readonly config: ConfigService) {}

  get jwtSecret(): string {
    return this.config.get<string>('JWT_SECRET') ?? '';
  }
}

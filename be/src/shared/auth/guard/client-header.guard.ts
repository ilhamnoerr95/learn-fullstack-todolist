import {
  Injectable,
  CanActivate,
  ExecutionContext,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { Request } from 'express';

// yg belom token, lalu login

@Injectable()
export class ClientHeaderGuard implements CanActivate {
  private readonly logger = new Logger(ClientHeaderGuard.name);

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest<Request>();

    const device = request.headers['device'];
    const version = request.headers['version'];
    const key = request.headers['key'];

    if (device !== 'web' || version !== '1' || key !== 'test') {
      this.logger.error('CLIENT_KEY is not configured in server environment!');
      throw new UnauthorizedException('device, version, key salah');
    }

    return true;
  }
}

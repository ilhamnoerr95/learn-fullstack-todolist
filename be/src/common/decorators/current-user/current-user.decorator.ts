// current-user.decorator.ts
import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';

export interface AuthUser {
  id: string;
  name: string;
  username: string;
  email: string;
}

// 2. Extend tipe Request bawaan Express
interface RequestWithUser extends Request {
  user?: AuthUser;
}

export const CurrentUser = createParamDecorator(
  (data: keyof AuthUser | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<RequestWithUser>();
    const user = request.user; // atau request.headers['user'] jika masih di header

    return data ? user?.[data] : user;
  },
);

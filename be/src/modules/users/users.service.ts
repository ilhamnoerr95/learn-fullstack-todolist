import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/infrastructure/prisma/prisma.service';
import { User } from 'generated/prisma/client';

export type CreateUserResponse = Pick<User, 'username' | 'email' | 'createdAt'>;
export type GetUserResponse = Pick<
  User,
  'id' | 'username' | 'email' | 'createdAt'
>;

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async getAllUsers(): Promise<GetUserResponse[]> {
    const result = await this.prisma.user.findMany({
      select: {
        id: true,
        username: true,
        email: true,
        createdAt: true,
      },
    });

    return result;
  }
  async getUser(identifiers: string): Promise<GetUserResponse> {
    const user = await this.prisma.user.findFirst({
      where: {
        OR: [
          { id: identifiers },
          { username: identifiers },
          { email: identifiers },
        ],
      },
      select: {
        id: true,
        username: true,
        email: true,
        createdAt: true,
      },
    });

    if (!user) {
      throw new NotFoundException('User tidak ditemukan');
    }

    return user;
  }
}

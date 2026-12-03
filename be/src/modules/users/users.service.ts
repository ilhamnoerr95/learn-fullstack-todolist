import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from 'src/infrastructure/prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from 'generated/prisma/client';
import * as argon2 from 'argon2';
import { LoginUserDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';

export type CreateUserResponse = Pick<User, 'username' | 'email' | 'createdAt'>;
export type GetUserResponse = Pick<
  User,
  'id' | 'username' | 'email' | 'createdAt'
>;

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async createUser(body: CreateUserDto): Promise<CreateUserResponse> {
    const { username, email, password } = body;
    const checkUsername = await this.prisma.user.findUnique({
      where: { username: username.toLocaleLowerCase().trim() },
    });

    if (checkUsername) {
      throw new ConflictException(
        'Username sudah terpakai, gunakan username yg lain',
      );
    }

    const checkEmail = await this.prisma.user.findUnique({
      where: { email: email.toLocaleLowerCase().trim() },
    });

    if (checkEmail) {
      throw new ConflictException(
        'Email sudah terpakai, gunakan email yg lain',
      );
    }
    const passwordHash = await argon2.hash(password);

    const result = await this.prisma.user.create({
      data: { ...body, password: passwordHash },
    });

    return {
      createdAt: result.createdAt,
      username: result.username,
      email: result.email,
    };
  }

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

  async login(body: LoginUserDto): Promise<{ accessToken: string }> {
    const { identifier, password } = body;
    const user = await this.prisma.user.findFirst({
      where: {
        OR: [{ username: identifier }, { email: identifier }],
      },
      select: {
        id: true,
        username: true,
        email: true,
        createdAt: true,
        password: true,
      },
    });

    if (!user || !(await argon2.verify(user.password, password))) {
      throw new UnauthorizedException('User & password salah');
    }
    const payload = {
      id: user.id,
      username: user.username,
      email: user.email,
    };

    const accessToken = await this.jwtService.signAsync(payload);

    return {
      accessToken,
    };
  }
}

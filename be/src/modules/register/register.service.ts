import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from 'src/infrastructure/prisma/prisma.service';
import { LoginUserDto } from './dto/login.dto';
import * as argon2 from 'argon2';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from 'generated/prisma/client';

export type CreateUserResponse = Pick<User, 'username' | 'email' | 'createdAt'>;

@Injectable()
export class RegisterService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async register(body: CreateUserDto): Promise<CreateUserResponse> {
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

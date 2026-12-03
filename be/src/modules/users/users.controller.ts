import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginUserDto } from './dto/login.dto';

@Controller({ path: 'users', version: '1' })
export class UsersController {
  constructor(private readonly userService: UsersService) {}

  @Post('register')
  async create(@Body() createUser: CreateUserDto) {
    return await this.userService.createUser(createUser);
  }

  @Get('all-users')
  async getAllUser() {
    return await this.userService.getAllUsers();
  }

  @Get(':identifiers')
  async getUser(@Param('identifiers') identifiers: string) {
    return await this.userService.getUser(identifiers);
  }

  @Post('login')
  async loginUser(@Body() loginPayload: LoginUserDto) {
    const response = await this.userService.login(loginPayload);

    const result = {
      message: 'ok',
      data: response,
    };

    return result;
  }
}

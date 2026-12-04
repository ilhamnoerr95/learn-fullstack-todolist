import { Controller, Get, Param } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller({ path: 'users', version: '1' })
export class UsersController {
  constructor(private readonly userService: UsersService) {}

  @Get('all-users')
  async getAllUser() {
    return await this.userService.getAllUsers();
  }

  @Get(':identifiers')
  async getUser(@Param('identifiers') identifiers: string) {
    return await this.userService.getUser(identifiers);
  }
}

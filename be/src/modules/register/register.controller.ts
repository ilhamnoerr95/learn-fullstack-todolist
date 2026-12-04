import { Body, Controller, Post } from '@nestjs/common';
import { RegisterService } from './register.service';
import { LoginUserDto } from './dto/login.dto';
import { CreateUserDto } from './dto/create-user.dto';

@Controller({ path: 'register', version: '1' })
export class RegisterController {
  constructor(private readonly registerService: RegisterService) {}

  @Post('create')
  async create(@Body() createUser: CreateUserDto) {
    return await this.registerService.register(createUser);
  }

  @Post('login')
  async loginUser(@Body() loginPayload: LoginUserDto) {
    const response = await this.registerService.login(loginPayload);

    const result = {
      message: 'ok',
      data: response,
    };

    return result;
  }
}

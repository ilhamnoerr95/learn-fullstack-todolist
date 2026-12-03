import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AppConfigService } from 'src/shared/config/app-config.service';

@Module({
  imports: [
    JwtModule.registerAsync({
      global: true, // agar jwt bisa digunakan secara global di guard manapun
      inject: [AppConfigService],
      useFactory: (config: AppConfigService) => ({
        secret: config.jwtSecret,
        signOptions: { expiresIn: '1h' },
      }),
    }),
  ],
})
export class AuthModule {}

import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { JwtModule } from '../jwt/jwt.module';
import { CookiesService } from '../cookies/cookies.service';

@Module({
  imports: [
    ConfigModule,
    ClientsModule.registerAsync([
      {
        name: 'USER_PACKAGE',
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (configService: ConfigService) => ({
          transport: Transport.GRPC,
          options: {
            url: configService.get<string>('USER_SERVICE_GRPC_URL'),
            package: 'user',
            protoPath: join(process.cwd(), 'libs/proto/user.proto',),
          },
        }),
      }
    ]),
    JwtModule
  ],
  controllers: [AuthController],
  providers: [AuthService, CookiesService],
  exports: [AuthService]
})
export class AuthModule { }

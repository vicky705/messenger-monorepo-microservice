import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { ConfigModule } from '@nestjs/config';
import { join } from 'path';
import { UsersModule } from './users/users.module';
import { DatabaseModule } from '@app/database';
import { KafkaModule } from 'libs/notification-contracts';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: join(process.cwd(), 'apps/user/.env'),
    }),
    UsersModule,
    DatabaseModule,
    KafkaModule
  ],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule{}

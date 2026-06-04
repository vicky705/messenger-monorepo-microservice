import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User, UserSchema } from './schema/users.schama';
import { MongooseModule } from '@nestjs/mongoose';
import { Password, PasswordSchema } from './schema/password.schema';
import { Devices, DevicesSchema } from './schema/device.schema';
import { UsersGrpcController } from './users.grpc.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
      { name: Password.name, schema: PasswordSchema },
      { name: Devices.name, schema: DevicesSchema },
    ]),
  ],
  controllers: [UsersController, UsersGrpcController],
  providers: [UsersService],
})
export class UsersModule {}

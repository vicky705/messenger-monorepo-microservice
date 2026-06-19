import { Module } from '@nestjs/common';
import { ConsumersController } from './consumers.controller';
import { NotificationModule } from '../notification/notification.module';

@Module({
  imports: [NotificationModule],
  controllers: [ConsumersController]
})
export class ConsumersModule {}

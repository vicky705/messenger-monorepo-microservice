import { Module } from '@nestjs/common';
import { NotificationServiceController } from './notification-service.controller';
import { NotificationServiceService } from './notification-service.service';
import { ConfigModule } from '@nestjs/config';
import { join } from 'path';
import { KafkaModule } from 'libs/notification-contracts';
import { HealthModule } from './health/health.module';
import { EmailModule } from './chennels/email/email.module';
import { ConsumersModule } from './consumers/consumers.module';
import { NotificationModule } from './notification/notification.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: join(process.cwd(), 'apps/notification-service/.env'),
    }),
    HealthModule,
    EmailModule,
    ConsumersModule,
    NotificationModule,
    KafkaModule,
  ],
  controllers: [NotificationServiceController],
  providers: [NotificationServiceService],
})
export class NotificationServiceModule {}
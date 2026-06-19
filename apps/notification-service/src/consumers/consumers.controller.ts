import { Controller, Logger } from '@nestjs/common';
import { NotificationService } from '../notification/notification.service';
import { Ctx, EventPattern, KafkaContext, Payload } from '@nestjs/microservices';
import { NotificationPayload, TOPICS } from 'libs/notification-contracts';

@Controller('')
export class ConsumersController {
    private readonly logger = new Logger(ConsumersController.name);

    constructor(
        private readonly notificationService: NotificationService
    ) { }

    @EventPattern(TOPICS.INSTANT_NOTIFICATION)
    async handleNotificationInstant(
        @Payload() payload: NotificationPayload,
        @Ctx() context: KafkaContext,
    ) {
        const partition = context.getPartition();
        
        this.logger.log(`Received Instant ${payload.channel} notification Partation ${partition}`);

        await this.notificationService.process(payload);
    }

    @EventPattern(TOPICS.BULK_NOTIFICATION)
    async handleNotificationBulk(
        @Payload() payload: NotificationPayload,
        @Ctx() context: KafkaContext,
    ) {
        const partition = context.getPartition();
        
        this.logger.log(`Received Bulk ${payload.channel} notification Partation ${partition}`);

        await this.notificationService.process(payload);
    }
}

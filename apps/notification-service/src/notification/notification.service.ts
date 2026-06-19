import { Injectable } from '@nestjs/common';
import { EmailService } from '../chennels/email/email.service';
import { NotificationChannel, NotificationPayload } from 'libs/notification-contracts';

@Injectable()
export class NotificationService {
    constructor(
        private readonly emailService: EmailService
    ) { }

    async process(
        payload: NotificationPayload,
    ) {
        switch (payload.channel) {
            case NotificationChannel.EMAIL:
                return this.emailService.send(payload);

            default:
                throw new Error(`Unsupported channel ${payload.channel}`);
        }
    }
}

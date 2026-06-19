import { MailerService } from '@nestjs-modules/mailer';
import { Injectable, Logger } from '@nestjs/common';
import { NotificationPayload } from 'libs/notification-contracts';

@Injectable()
export class EmailService {
    private readonly logger = new Logger(EmailService.name);

    constructor(
        private readonly mailerService: MailerService
    ) {}

    async send(payload: NotificationPayload) {
        try{
            await this.mailerService.sendMail({
                to: payload.recipient,
                subject: 'OTP for testing',
                html: payload.data
            })
        }
        catch (error) {
            this.logger.error(error);
        }
    }
}
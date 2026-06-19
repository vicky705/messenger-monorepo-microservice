import { NotificationChannel } from './notification-channel.enum';

export interface NotificationPayload<T = any> {
    id: string;

    channel: NotificationChannel;

    template?: string;

    recipient: string;

    data: T;

    metadata?: Record<string, any>;

    createdAt: string;
}
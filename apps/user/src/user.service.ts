import { Inject, Injectable } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';
import { KAFKA_CLIENT, NotificationChannel, NotificationPayload, TOPICS } from 'libs/notification-contracts';

@Injectable()
export class UserService {
  constructor(
    @Inject(KAFKA_CLIENT)
    private readonly kafkaClient: ClientKafka,
  ) { }
  async getHealth() {
    // const producer = this.kafkaClient.
    const payload: NotificationPayload<string> = {
      channel: NotificationChannel.EMAIL,
      createdAt: new Date().toISOString(),
      data: "Health API Accessed",
      id: "sdfjhskjdf",
      recipient: 'vicky@gmail.com'  
    }

    this.kafkaClient.emit(TOPICS.INSTANT_NOTIFICATION, payload)

    return {
      status: 'ok',
      service: 'User Service',
      timestamp: new Date().toISOString(),
      env: process.env.mode || 'production',
    };
  }
}

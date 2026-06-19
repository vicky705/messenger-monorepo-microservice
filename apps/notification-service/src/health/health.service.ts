import { Injectable } from '@nestjs/common';

@Injectable()
export class HealthService {
    getHealth() {
        return {
            status: 'ok',
            service: 'Notification service',
            timestamp: new Date().toISOString(),
            env: process.env.mode || 'production',
        }
    }
}

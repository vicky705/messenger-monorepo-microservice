import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
  getHealth(): any {
    return {
      status: 'ok',
      service: 'User Service',
      timestamp: new Date().toISOString(),
      env: process.env.mode || 'production',
    };
  }
}

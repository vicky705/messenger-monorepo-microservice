import { Injectable } from '@nestjs/common';

@Injectable()
export class ApiGatewayService {
  getHealth(): any {
    return {
      status: 'ok',
      service: 'API Gateway',
      timestamp: new Date().toISOString(),
      env: process.env.mode || 'production',
    };
  }
}

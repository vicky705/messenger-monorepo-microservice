import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { ApiGatewayController } from './api-gateway.controller';
import { ApiGatewayService } from './api-gateway.service';
import { ConfigModule } from '@nestjs/config';
import { join } from 'path';
import { AuthModule } from './auth/auth.module';
import { JwtModule } from './jwt/jwt.module';
import { CookiesService } from './cookies/cookies.service';
import { AuthMiddleware } from './auth/auth.middleware';
import { ProxyMiddleware } from './proxy/proxy.middleware';
import { KafkaModule } from 'libs/notification-contracts';
import { RedisModule } from 'libs/redis';
import { RouteInfo } from '@nestjs/common/interfaces';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: join(process.cwd(), 'apps/api-gateway/.env'),
    }),
    AuthModule,
    JwtModule,
    RedisModule,
    KafkaModule,
  ],
  controllers: [ApiGatewayController],
  providers: [ApiGatewayService, CookiesService],
})
export class ApiGatewayModule implements NestModule {

  private PathToExcludeForAuth: string[] = [
    'auth/validate', 
    'auth/send-otp',
    'auth/verify-otp',
    'auth/reset-password',
    'auth/referesh-token',
    'health',
    '*path/health',
  ];
  private PathToExcludeForProxy: string[] = [
    'auth',
    'health',
    'auth/*path'
  ];

  configure(consumer: MiddlewareConsumer) {
    // Auth
    consumer
      .apply(AuthMiddleware)
      .exclude(...this.toRouteInfo(this.PathToExcludeForAuth))
      .forRoutes({ path: '*', method: RequestMethod.ALL });

    // Proxy
    consumer
      .apply(ProxyMiddleware)
      .exclude(...this.toRouteInfo(this.PathToExcludeForProxy))
      .forRoutes({ path: '*', method: RequestMethod.ALL });
  }

  private toRouteInfo(paths: string[]): RouteInfo[] {
    return paths.map((path) => ({
      path,
      method: RequestMethod.ALL,
    }));
  }
}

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

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: join(process.cwd(), 'apps/api-gateway/.env'),
    }),
    AuthModule,
    JwtModule,
  ],
  controllers: [ApiGatewayController],
  providers: [ApiGatewayService, CookiesService],
})
export class ApiGatewayModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    // Auth
    consumer
      .apply(AuthMiddleware)
      .exclude({
        path: 'auth/validate',
        method: RequestMethod.ALL,
      })
      .forRoutes({path: '*', method: RequestMethod.ALL});

    // Proxy
    consumer
      .apply(ProxyMiddleware)
      .exclude(
        { path: 'auth', method: RequestMethod.ALL },
        { path: 'auth/*path', method: RequestMethod.ALL },
      )
      .forRoutes({path: '*', method: RequestMethod.ALL});
  }
}

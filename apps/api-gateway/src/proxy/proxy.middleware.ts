import {
  Injectable,
  Logger,
  NestMiddleware,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  createProxyMiddleware,
  fixRequestBody,
} from 'http-proxy-middleware';

@Injectable()
export class ProxyMiddleware implements NestMiddleware {
  private readonly logger = new Logger(
    ProxyMiddleware.name,
  );

  private proxies: Record<string, any>;

  constructor(
    private readonly configService: ConfigService,
  ) {
    this.proxies = {
      '/users': createProxyMiddleware({
        target: this.configService.getOrThrow<string>('USER_SERVICE_URL'),
        changeOrigin: true,

        on: {
          proxyReq: (proxyReq, req: any) => {
            this.logger.log(`Proxying ${req.method} ${req.originalUrl}`);
            fixRequestBody(proxyReq, req);
          },

          proxyRes: (proxyRes, req: any) => {
            this.logger.log(`Response ${proxyRes.statusCode} for ${req.method} ${req.originalUrl}`);
          },

          error: (err, req: any) => {
            this.logger.error(`Proxy error for ${req.method} ${req.originalUrl}`, err.stack);
          },
        },
      }),
      '/notification': createProxyMiddleware({
        target: this.configService.getOrThrow<string>('NOTIFICATION_SERVICE_URL'),
        changeOrigin: true,
        pathRewrite: {
          '^/notification': '',
        },
        on: {
          proxyReq: (proxyReq, req: any) => {
            this.logger.log(`Proxying ${req.method} ${req.originalUrl}`);
            fixRequestBody(proxyReq, req);
          },

          proxyRes: (proxyRes, req: any) => {
            this.logger.log(`Response ${proxyRes.statusCode} for ${req.method} ${req.originalUrl}`);
          },

          error: (err, req: any) => {
            this.logger.error(`Proxy error for ${req.method} ${req.originalUrl}`, err.stack);
          },
        },
      })
    };
  }

  use(req: any, res: any, next: () => void) {
    const path = req.originalUrl;
    
    for (const prefix of Object.keys(this.proxies)) {
      if (path.startsWith(prefix)) {
        return this.proxies[prefix](req, res, next);
      }
    }

    this.logger.warn(`No proxy route found for ${req.originalUrl}`);
    throw new NotFoundException(`No proxy route found for ${req.originalUrl}`)
    // next();
  }
}
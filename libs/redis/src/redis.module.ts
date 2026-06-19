import {
    Global,
    Inject,
    Logger,
    Module,
    OnModuleDestroy,
} from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { createClient, RedisClientType } from 'redis';

import { REDIS_CLIENT } from './redis.constants';
import { RedisService } from './redis.service';

@Global()
@Module({
    imports: [ConfigModule],
    providers: [
        {
            provide: REDIS_CLIENT,
            inject: [ConfigService],
            useFactory: async (
                configService: ConfigService,
            ): Promise<RedisClientType> => {
                const logger = new Logger('RedisModule');

                const client = createClient({
                    socket: {
                        host: configService.getOrThrow<string>('REDIS_HOST'),
                        port: configService.getOrThrow<number>('REDIS_PORT'),
                    },
                    password: configService.get<string>('REDIS_PASSWORD'),
                    database: configService.get<number>('REDIS_DB', 0),
                });

                client.on('connect', () => logger.log('Redis connected'));
                client.on('ready', () => logger.log('Redis ready'));
                client.on('error', err =>
                    logger.error(`Redis error: ${err.message}`),
                );
                client.on('reconnecting', () =>
                    logger.warn('Redis reconnecting...'),
                );
                client.on('end', () =>
                    logger.warn('Redis connection closed'),
                );

                await client.connect();

                return client;
            },
        },
        RedisService,
    ],
    exports: [REDIS_CLIENT, RedisService],
})
export class RedisModule implements OnModuleDestroy {
    constructor(
        @Inject(REDIS_CLIENT)
        private readonly redis: RedisClientType,
    ) { }

    async onModuleDestroy() {
        await this.redis.quit();
    }
}
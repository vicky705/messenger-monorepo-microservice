import { Inject, Injectable } from '@nestjs/common';
import { RedisClientType } from 'redis';
import { REDIS_CLIENT } from './redis.constants';

@Injectable()
export class RedisService {
    constructor(
        @Inject(REDIS_CLIENT)
        private readonly redis: RedisClientType,
    ) { }

    async set(
        key: string,
        value: string,
        ttl?: number,
    ): Promise<void> {
        if (ttl) {
            await this.redis.set(key, value, {
                EX: ttl,
            });
        } else {
            await this.redis.set(key, value);
        }
    }

    async get(key: string): Promise<string | null | {}> {
        return this.redis.get(key);
    }

    async del(key: string): Promise<number> {
        return this.redis.del(key);
    }

    async exists(key: string): Promise<boolean> {
        return (await this.redis.exists(key)) === 1;
    }

    async expire(key: string, seconds: number): Promise<boolean | number> {
        return await this.redis.expire(key, seconds);
    }
}
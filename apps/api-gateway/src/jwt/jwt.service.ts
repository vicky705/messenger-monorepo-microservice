import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService as NestJwtService } from '@nestjs/jwt';
import {
    AccessTokenPayload,
    RefreshTokenPayload,
} from './jwt-payload.interface';

@Injectable()
export class JwtService {
    constructor(
        private readonly jwtService: NestJwtService,
        private readonly configService: ConfigService,
    ) { }

    generateAccessToken(payload: AccessTokenPayload): string {
        return this.jwtService.sign(payload, {
            secret: this.configService.getOrThrow<string>('JWT_ACCESS_SECRET'),
            expiresIn: this.configService.get<string>(
                'JWT_ACCESS_EXPIRATION',
            ) as any,
        });
    }

    generateRefreshToken(payload: RefreshTokenPayload): string {
        return this.jwtService.sign(payload, {
            secret: this.configService.getOrThrow<string>('JWT_REFRESH_SECRET'),
            expiresIn: this.configService.get<string>(
                'JWT_REFRESH_EXPIRATION',
            ) as any,
        });
    }

    verifyAccessToken(token: string): AccessTokenPayload {
        return this.jwtService.verify<AccessTokenPayload>(token, {
            secret: this.configService.getOrThrow<string>('JWT_ACCESS_SECRET'),
        });
    }

    verifyRefreshToken(token: string): RefreshTokenPayload {
        return this.jwtService.verify<RefreshTokenPayload>(token, {
            secret: this.configService.getOrThrow<string>('JWT_REFRESH_SECRET'),
        });
    }

    decodeToken<T>(token: string): T | null {
        return this.jwtService.decode(token) as T | null;
    }
}
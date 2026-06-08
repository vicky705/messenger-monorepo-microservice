import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { CookieOptions, Response } from 'express';

@Injectable()
export class CookiesService {
    constructor(
        private readonly configService: ConfigService,
    ) { }

    private getCookieOptions(maxAge: number): CookieOptions {
        return {
            httpOnly:
                this.configService.get<string>(
                    'COOKIE_HTTP_ONLY',
                    'true',
                ) === 'true',

            secure:
                this.configService.get<string>(
                    'COOKIE_SECURE',
                    'false',
                ) === 'true',

            sameSite: this.configService.get<
                'strict' | 'lax' | 'none'
            >('COOKIE_SAME_SITE', 'lax'),

            maxAge,
            path: '/',
        };
    }

    setAccessTokenCookie(
        res: Response,
        accessToken: string,
    ): void {
        const maxAge = Number(
            this.configService.get<number>(
                'COOKIE_ACCESS_MAX_AGE',
                15 * 60 * 1000,
            ),
        );

        res.cookie(
            'access_token',
            accessToken,
            this.getCookieOptions(maxAge),
        );
    }

    clearAuthCookies(res: Response): void {
        res.clearCookie('access_token', {
            path: '/',
        });
    }

}

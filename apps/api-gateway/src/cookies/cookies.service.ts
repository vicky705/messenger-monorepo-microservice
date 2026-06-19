import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { CookieOptions, Response } from 'express';

@Injectable()
export class CookiesService {
    constructor(private readonly configService: ConfigService) { }

    private getDefaultOptions(maxAge?: number): CookieOptions {
        return {
            httpOnly:
                this.configService.get<string>('COOKIE_HTTP_ONLY', 'true') === 'true',

            secure:
                this.configService.get<string>('COOKIE_SECURE', 'false') === 'true',

            sameSite: this.configService.get<'strict' | 'lax' | 'none'>(
                'COOKIE_SAME_SITE',
                'lax',
            ),

            path: '/',
            ...(maxAge && { maxAge }),
        };
    }

    setCookie(
        res: Response,
        name: string,
        value: string,
        options?: CookieOptions,
    ): void {
        res.cookie(name, value, {
            ...this.getDefaultOptions(options?.maxAge),
            ...options,
        });
    }

    clearCookie(
        res: Response,
        name: string,
        options?: CookieOptions,
    ): void {
        res.clearCookie(name, {
            ...this.getDefaultOptions(),
            ...options,
        });
    }

    clearCookies(
        res: Response,
        names: string[],
        options?: CookieOptions,
    ): void {
        names.forEach((name) =>
            this.clearCookie(res, name, options),
        );
    }
}
import { Injectable } from '@nestjs/common';
import { JwtService as NestJwtService } from '@nestjs/jwt';



@Injectable()
export class JwtService {
    constructor(
        private readonly jwtService: NestJwtService,
    ) { }

    generateToken(payload: { sub: string }): string {
        return this.jwtService.sign(payload);
    }

    verifyToken(token: string) {
        return this.jwtService.verify(token);
    }

    decodeToken(token: string) {
        return this.jwtService.decode(token);
    }
}

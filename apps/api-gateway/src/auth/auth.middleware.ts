import { Inject, Injectable, Logger, NestMiddleware, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '../jwt/jwt.service';
import { AuthService } from './auth.service';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  private readonly logger = new Logger(AuthMiddleware.name);
  constructor(
    private readonly jwtService: JwtService,
    private readonly authService: AuthService,
  ){}

  async use(req: any, res: any, next: () => void) {
    const token = req.cookies?.access_token;
    
    if (!token) throw new UnauthorizedException('Unauthorize Access');

    const currentUserId = this.jwtService.verifyAccessToken(token).sub;

    if(!currentUserId) throw new UnauthorizedException('Unauthorize Access');

    try{
      const user = await this.authService.getUserById(currentUserId); 
      req['user'] = user.data
      next();
    }
    catch(error) {
      throw error;
    }
  }
}

import { Body, Controller, Get, Post, Req, Res, UnauthorizedException, UseFilters, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ValidateUserEmailPasswordRequest } from 'libs/proto/generated/user';
import { GrpcToHttpExceptionFilter } from '@app/common';
import { JwtService } from '../jwt/jwt.service';
import { CookiesService } from '../cookies/cookies.service';
import { Response } from 'express';

@UseFilters(GrpcToHttpExceptionFilter)
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly jwtService: JwtService,
    private readonly cookiesService: CookiesService,
  ) { }

  @Post('/validate')
  async validateUser(
    @Body() body: ValidateUserEmailPasswordRequest,
    @Res({ passthrough: true }) res: Response
  ): Promise<any> {
    const { email, password } = body;
    const user = await this.authService.validateUser(email, password);
    const token = this.jwtService.generateToken({ sub: user.data.id });
    this.cookiesService.setAccessTokenCookie(res, token);
    return user;
  }

  @Get('/logout')
  async logout(
    @Res({ passthrough: true }) res: Response
  ): Promise<{ message: string }> {
    this.cookiesService.clearAuthCookies(res);
    return { message: 'Logged out successfully' };
  }

  @Get("profile")
  async getInfo(
    @Req() req: Request
  ) {
    const user = req['user'];
    if(!user) throw new UnauthorizedException("Unauthorise access");
    return user;
  }
}

import { Body, Controller, Get, HttpCode, HttpStatus, Inject, Post, Req, Res, UnauthorizedException, UseFilters, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ValidateUserEmailPasswordRequest } from 'libs/proto/generated/user';
import { GrpcToHttpExceptionFilter } from '@app/common';
import { JwtService } from '../jwt/jwt.service';
import { CookiesService } from '../cookies/cookies.service';
import { Response } from 'express';
import crypto from 'crypto'
import { KAFKA_CLIENT, NotificationChannel, NotificationPayload, TOPICS } from 'libs/notification-contracts';
import { ClientKafka } from '@nestjs/microservices';
import { REDIS_CLIENT, RedisService } from 'libs/redis';

@UseFilters(GrpcToHttpExceptionFilter)
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly jwtService: JwtService,
    private readonly cookiesService: CookiesService,
    @Inject(KAFKA_CLIENT)
    private readonly kafkaClient: ClientKafka,
    @Inject(REDIS_CLIENT)
    private readonly redisService: RedisService
  ) { }

  @Post('/validate')
  async validateUser(
    @Body() body: ValidateUserEmailPasswordRequest,
    @Res({ passthrough: true }) res: Response
  ): Promise<any> {
    const { email, password } = body;
    const user = await this.authService.validateUser(email, password);
    const token = this.jwtService.generateToken({ sub: user.data.id });
    this.cookiesService.setCookie(res, 'access_token', token);
    return user;
  }

  @Get('/logout')
  async logout(
    @Res({ passthrough: true }) res: Response
  ): Promise<{ message: string }> {
    this.cookiesService.clearCookie(res, 'access_token');
    return { message: 'Logged out successfully' };
  }

  @Get("profile")
  async getInfo(
    @Req() req: Request
  ) {
    const user = req['user'];
    if (!user) throw new UnauthorizedException("Unauthorise access");
    return user;
  }

  @HttpCode(HttpStatus.OK)
  @Post("/send-otp")
  async sendOtp(@Body() body: { email: string }) {
    const { email } = body;
    const user = await this.authService.getUserByEmail(email);

    const otp = crypto.randomInt(100000, 1000000).toString();

    const key = this.getOtpKey(user.data.id.toString());
    this.redisService.set(key, otp, 300);
    console.log({ otp })
    const payload: NotificationPayload<string> = {
      channel: NotificationChannel.EMAIL,
      createdAt: new Date().toString(),
      data: `<p>OTP : ${otp}</p>`,
      id: crypto.randomUUID(),
      recipient: email
    }
    this.kafkaClient.emit(TOPICS.INSTANT_NOTIFICATION, payload);
    return `OTP has been send successfully to ${email}`;
  }

  @HttpCode(HttpStatus.OK)
  @Post("/verify-otp")
  async verifyOtp(
    @Body() body: { email: string, otp: string },
    @Res({ passthrough: true }) res: Response
  ) {
    const { email, otp } = body;
    const user = await this.authService.getUserByEmail(email);
    const key = this.getOtpKey(user.data.id.toString());
    const oldOtp = await this.redisService.get(key);
    if (!oldOtp) throw new UnauthorizedException('OTP has expired');
    if (otp !== oldOtp) throw new UnauthorizedException('Invalid OTP');
    const token = this.jwtService.generateToken({ sub: user.data.email });
    this.cookiesService.setCookie(res, 'otp_verification_code', token, {
      path: '/auth/reset-password'
    });
    this.redisService.del(key);
    return 'Otp Verified successfully.'
  }

  @Post("reset-password")
  async resetPassword(
    @Req() req: any,
    @Body() body: { password: string },
    @Res({ passthrough: true }) res: Response
  ) {
    const token = req.cookies?.otp_verification_code;
    if (!token) throw new UnauthorizedException('Invalid Access');
    const email = await this.jwtService.decodeToken(token)?.sub;
    if (!email) throw new UnauthorizedException('Invalid Access');
    const user = await this.authService.getUserByEmail(email);
    if (!user.success) throw new UnauthorizedException('Invalid Access');
    await this.authService.updatePasswordById(user.data.id.toString(), body.password);
    this.cookiesService.clearCookie(res, 'otp_verification_code', {
      path: '/auth/reset-password',
    });
    return 'Password changed successfully'
  }

  private getOtpKey(id: string) {
    return `otp:user:${id}`;
  }
}

import { Body, Controller, Get, UseFilters } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ValidateUserEmailPasswordRequest } from 'libs/proto/generated/user';
import { GrpcToHttpExceptionFilter } from '@app/common';

@UseFilters(GrpcToHttpExceptionFilter)
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService
  ) {}

  @Get('/validate')
  async validateUser(@Body() body: ValidateUserEmailPasswordRequest): Promise<any> {
    const { email, password } = body;
    return this.authService.validateUser(email, password);
  }
}

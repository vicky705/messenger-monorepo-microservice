import { Controller, Get } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get("/health")
  getHealth() {
    return this.userService.getHealth();
  }
}

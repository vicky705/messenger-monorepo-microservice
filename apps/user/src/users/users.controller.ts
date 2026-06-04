import { Controller } from '@nestjs/common';
import { UsersService } from './users.service';
import { BaseController } from '@app/database';
import { UserDocument } from './schema/users.schama';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController extends BaseController<UserDocument, CreateUserDto, UpdateUserDto> {
  constructor(
    private readonly usersService: UsersService
  ) {
    super(usersService);
  }
}

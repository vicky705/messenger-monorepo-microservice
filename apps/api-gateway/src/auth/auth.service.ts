import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { UserServiceClient, UserServiceDefinition } from 'libs/proto/generated/user';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class AuthService implements OnModuleInit {
    private userService: UserServiceClient;
    constructor(
        @Inject('USER_PACKAGE') 
        private readonly client: ClientGrpc,
    ) {}

    onModuleInit() {
        this.userService = this.client.getService<UserServiceClient>(UserServiceDefinition.name);
    }

    async validateUser(email: string, password: string): Promise<any> {
        const result = await firstValueFrom(this.userService.validateUserEmailPassword({ email, password }));
        return result;
    }
}
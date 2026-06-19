import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { UserResponse, UserServiceClient, UserServiceDefinition, ValidateUserEmailPasswordResponse } from 'libs/proto/generated/user';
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

    async validateUser(email: string, password: string): Promise<ValidateUserEmailPasswordResponse> {
        const result = await firstValueFrom(this.userService.validateUserEmailPassword({ email, password }));
        return result;
    }

    async getUserById(id: string): Promise<UserResponse> {
        return await firstValueFrom(this.userService.getUserById({id}));
    }

    async getUserByEmail(email: string): Promise<UserResponse> {
        return await firstValueFrom(this.userService.getUserByEmail({email}))
    }

    async updatePasswordById(id: string, password: string) {
        return await firstValueFrom(this.userService.updatePasswordById({id, password}));
    }
}
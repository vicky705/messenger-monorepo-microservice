import { Controller, UseFilters } from "@nestjs/common";
import { UsersService } from "./users.service";
import { GrpcMethod } from "@nestjs/microservices";
import { GetPasswordByUserIdRequest, GetPasswordByUserIdResponse, GetUserByEmailRequest, GetUserByIdRequest, UpdatePasswordRequest, UpdatePasswordResponse, UserResponse, UserServiceDefinition, ValidateUserEmailPasswordRequest, ValidateUserEmailPasswordResponse } from "libs/proto/generated/user";
import { HttpToGrpcExceptionFilter } from "@app/common";
import { User } from "./schema/users.schama";

@UseFilters(HttpToGrpcExceptionFilter)
@Controller()
export class UsersGrpcController {
    
    constructor(private readonly usersService: UsersService) { }

    @GrpcMethod(UserServiceDefinition.name, UserServiceDefinition.methods.getUserByEmail.name)
    async GetUserByEmail(data: GetUserByEmailRequest): Promise<{ success: number, message: string, data: any }> {
        const { email } = data;
        const result = await this.usersService.findByEmail(email);
        return {
            success: 1,
            message: "User found",
            data: result
        };
    }

    @GrpcMethod(UserServiceDefinition.name, UserServiceDefinition.methods.getPasswordByUserId.name)
    async GetPasswordByUserId(data: GetPasswordByUserIdRequest): Promise<GetPasswordByUserIdResponse> {
        const result = await this.usersService.getPasswordByUserId(data.id);
        return {
            success: true,
            message: "Password found",
            password: result.passwordHash
        };
    }

    @GrpcMethod(UserServiceDefinition.name, UserServiceDefinition.methods.validateUserEmailPassword.name)
    async ValidateUserEmailPassword(data: ValidateUserEmailPasswordRequest): Promise<ValidateUserEmailPasswordResponse> {
        const { email, password } = data;
        const result = await this.usersService.validateUserEmailPassword(email, password);
        return {
            success: result.success,
            message: result.message,
            data: result.data
        };
    }

    @GrpcMethod(UserServiceDefinition.name, UserServiceDefinition.methods.getUserById.name)
    async getUserById(data: GetUserByIdRequest): Promise<UserResponse> {
        const { id } = data;
        const result = await this.usersService.findById(id) as any;
        return {
            success: true,
            message: 'User foudn',
            data: result
        }
    }

    @GrpcMethod(UserServiceDefinition.name, UserServiceDefinition.methods.updatePasswordById.name)
    async updarePassword(data: UpdatePasswordRequest): Promise<UpdatePasswordResponse> {
        const message = await this.usersService.updatePasswordById(data.id, data.password);
        return {
            success: true, 
            data: null,
            message
        }
    }
}
import {
    IsEmail,
    IsEnum,
    IsOptional,
    IsString,
    MinLength,
} from 'class-validator';

import { DeviceType } from '../enum/devices.enum';

export class CreateUserDto {
    @IsString()
    name: string;

    @IsEmail()
    email: string;

    @IsString()
    phoneNumber: string;

    @IsString()
    countryCode: string;

    @IsOptional()
    @IsString()
    profile?: string;

    @IsOptional()
    @IsString()
    privacy?: string;

    @IsString()
    @MinLength(6)
    password: string;

    @IsString()
    deviceId: string;

    @IsEnum(DeviceType)
    deviceType: DeviceType;

    @IsOptional()
    @IsString()
    deviceToken?: string;
}
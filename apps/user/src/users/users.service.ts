import { BaseService } from '@app/database';
import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { User, UserDocument } from './schema/users.schama';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';
import { Password } from './schema/password.schema';
import { Devices } from './schema/device.schema';
import { ValidateUserEmailPasswordResponse, UpdatePasswordResponse } from 'libs/proto/generated/user';

@Injectable()
export class UsersService extends BaseService<UserDocument> {
    constructor(
        @InjectModel(User.name)
        private readonly userModel: Model<UserDocument>,

        @InjectModel(Password.name)
        private readonly passwordModel: Model<Password>,

        @InjectModel(Devices.name)
        private readonly devicesModel: Model<Devices>
    ) {
        super(userModel);
    }

    override async create(data: CreateUserDto) {
        // Check if a user with the same email already exists
        const existingUser = await this.userModel.find({ email: data.email });
        if (existingUser.length > 0) {
            throw new ConflictException('User with this email already exists');
        }

        // Create a new user
        const user = await this.userModel.create(data);
        
        // Create a password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(data.password, salt);
        await this.passwordModel.create({
            userId: user._id.toString(),
            passwordHash: hashedPassword,
        });

        // create a device
        await this.devicesModel.create({
            userId: user._id.toString(),
            deviceId: data.deviceId,
            deviceType: data.deviceType,
            deviceToken: data.deviceToken,
        })

        // Return the created user
        return user;
    }

    async findByEmail(email: string) {
        const result = await this.userModel.findOne({ email });
        if (!result) {
            throw new NotFoundException('User with this email does not exist');
        }
        return result;
    }

    async getPasswordByUserId(userId: string): Promise<{ passwordHash: string } | null> {
        const result = await this.passwordModel.findOne({ userId });
        if (!result) {
            return null;
        }
        return { passwordHash: result.passwordHash };
    }

    async validateUserEmailPassword(email: string, password: string): Promise<ValidateUserEmailPasswordResponse> {
        const user = await this.findByEmail(email);
        const passwordData = await this.getPasswordByUserId(user._id.toString());
        if (!passwordData) {
            throw new ConflictException('Password not found for this user');
        }
        const isPassword = await bcrypt.compare(password, passwordData.passwordHash);
        if (!isPassword) throw new UnauthorizedException('Invalid Username or Password');
        return {
            success: true,
            message: 'User validated successfully',
            data: user as any,
        };

    }

    async updatePasswordById(id: string, password: string): Promise<string> {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        await this.passwordModel.findOneAndUpdate({ userId: id}, { passwordHash: hashedPassword}, {new: true});
        return 'Password changed successfully'
    }
}
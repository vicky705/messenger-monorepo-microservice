import {INestApplication} from '@nestjs/common';
import {MicroserviceOptions, Transport} from '@nestjs/microservices';
import { join } from 'path';

export const registerGrpcServer = (app: INestApplication) => {
    app.connectMicroservice<MicroserviceOptions>({
        transport:
            Transport.GRPC,

        options: {
            package: 'user',

            protoPath: join(
                process.cwd(),
                'libs/proto/user.proto',
            ),

            url:
                process.env.USER_GRPC_URL ||
                '0.0.0.0:5002',
        },
    });
};

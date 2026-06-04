import {
    ArgumentsHost,
    Catch,
    ExceptionFilter,
    HttpException,
    HttpStatus,
} from '@nestjs/common';

import { status as GrpcStatus } from '@grpc/grpc-js';

@Catch()
export class GrpcToHttpExceptionFilter
    implements ExceptionFilter {
    catch(exception: any) {
        const grpcCode = exception.code;

        const httpStatus = this.mapGrpcStatusToHttp(grpcCode);

        throw new HttpException(
            {
                success: false,
                statusCode: httpStatus,
                message:
                    exception.details ||
                    exception.message ||
                    'Internal Server Error',
            },
            httpStatus
        );
    }

    private mapGrpcStatusToHttp(code: number): number {

        switch (code) {

            case GrpcStatus.INVALID_ARGUMENT:
                return HttpStatus.BAD_REQUEST;

            case GrpcStatus.UNAUTHENTICATED:
                return HttpStatus.UNAUTHORIZED;

            case GrpcStatus.PERMISSION_DENIED:
                return HttpStatus.FORBIDDEN;

            case GrpcStatus.NOT_FOUND:
                return HttpStatus.NOT_FOUND;

            case GrpcStatus.ALREADY_EXISTS:
                return HttpStatus.CONFLICT;

            case GrpcStatus.RESOURCE_EXHAUSTED:
                return HttpStatus.TOO_MANY_REQUESTS;

            default:
                return HttpStatus.INTERNAL_SERVER_ERROR;
        }
    }
}
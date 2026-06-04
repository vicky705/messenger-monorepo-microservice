import {
    ArgumentsHost,
    Catch,
    HttpException,
    HttpStatus,
} from '@nestjs/common';

import {
    BaseRpcExceptionFilter,
} from '@nestjs/microservices';

import { status as GrpcStatus } from '@grpc/grpc-js';

import { throwError } from 'rxjs';

@Catch(HttpException)
export class HttpToGrpcExceptionFilter
    extends BaseRpcExceptionFilter {
    catch(
        exception: HttpException,
        host: ArgumentsHost,
    ) {

        const response = exception.getResponse();
        const httpStatus = exception.getStatus();

        let message: string;

        if (typeof response === 'string') {
            message = response;
        } else {
            message =
                (response as any).message || exception.message;
        }

        return throwError(() => ({
            code: this.mapHttpStatusToGrpc(httpStatus),
            message,
        }));
    }

    private mapHttpStatusToGrpc(status: number): number {

        switch (status) {

            case HttpStatus.BAD_REQUEST:
                return GrpcStatus.INVALID_ARGUMENT;

            case HttpStatus.UNAUTHORIZED:
                return GrpcStatus.UNAUTHENTICATED;

            case HttpStatus.FORBIDDEN:
                return GrpcStatus.PERMISSION_DENIED;

            case HttpStatus.NOT_FOUND:
                return GrpcStatus.NOT_FOUND;

            case HttpStatus.CONFLICT:
                return GrpcStatus.ALREADY_EXISTS;

            default:
                return GrpcStatus.INTERNAL;
        }
    }
}
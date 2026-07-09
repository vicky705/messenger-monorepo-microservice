import {
    ArgumentsHost,
    Catch,
    ExceptionFilter,
    HttpException,
    HttpStatus,
    Logger,
} from '@nestjs/common';

import { Request, Response } from 'express';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
    private logger = new Logger(GlobalExceptionFilter.name);

    catch(
        exception: any,
        host: ArgumentsHost,
    ) {
        this.logger.error(exception);
        const ctx =
            host.switchToHttp();

        const response =
            ctx.getResponse<Response>();

        const request =
            ctx.getRequest<Request>();

        let status =
            HttpStatus.INTERNAL_SERVER_ERROR;

        let message =
            'Internal server error';

        let errors: unknown = null;

        /*
        |--------------------------------------------------------------------------
        | NestJS HTTP Exceptions
        |--------------------------------------------------------------------------
        */

        if (
            exception instanceof HttpException
        ) {
            status =
                exception.getStatus();

            const exceptionResponse =
                exception.getResponse();

            if (
                typeof exceptionResponse ===
                'string'
            ) {
                message =
                    exceptionResponse;
            }

            else if (
                typeof exceptionResponse ===
                'object'
            ) {
                const res =
                    exceptionResponse as any;

                /*
                |--------------------------------------------------------------------------
                | DTO Validation Errors
                |--------------------------------------------------------------------------
                */

                if (
                    Array.isArray(
                        res.message,
                    )
                ) {
                    message =
                        'Validation failed';

                    errors =
                        res.message;
                } else {
                    message =
                        res.message ||
                        message;

                    errors =
                        res.errors ||
                        null;
                }
            }
        }

        /*
        |--------------------------------------------------------------------------
        | MongoDB Duplicate Key Error
        |--------------------------------------------------------------------------
        */

        else if (
            exception?.code === 11000
        ) {
            status =
                HttpStatus.CONFLICT;

            const field =
                Object.keys(
                    exception.keyPattern,
                )[0];

            message = `${field} already exists`;

            errors =
                exception.keyValue;
        }

        /*
        |--------------------------------------------------------------------------
        | Mongoose Validation Error
        |--------------------------------------------------------------------------
        */

        else if (
            exception?.name ===
            'ValidationError'
        ) {
            status =
                HttpStatus.BAD_REQUEST;

            message =
                'Mongoose validation failed';

            errors = Object.values(
                exception.errors,
            ).map(
                (err: any) =>
                    err.message,
            );
        }

        /*
        |--------------------------------------------------------------------------
        | Invalid Mongo ObjectId
        |--------------------------------------------------------------------------
        */

        else if (
            exception?.name ===
            'CastError'
        ) {
            status =
                HttpStatus.BAD_REQUEST;

            message =
                'Invalid ID format';

            errors = {
                field:
                    exception.path,
                value:
                    exception.value,
            };
        }

        /*
        |--------------------------------------------------------------------------
        | Final Response
        |--------------------------------------------------------------------------
        */

        response
            .status(status)
            .json({
                success: false,

                statusCode: status,

                message,

                errors,

                path: request.url,

                timestamp:
                    new Date().toISOString(),
            });
    }
}

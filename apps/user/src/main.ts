import { NestFactory } from '@nestjs/core';
import { UserModule } from './user.module';
import { Logger } from '@nestjs/common';
import { GlobalExceptionFilter, ResponseInterceptor } from '@app/common';
import { registerGrpcServer } from './grpc/grpc.server';

async function bootstrap() {
  const logger = new Logger(bootstrap.name);
  try {
    const app = await NestFactory.create(UserModule);

    registerGrpcServer(app);

    await app.startAllMicroservices();
    logger.log('gRPC User Service is running...');

    app.useGlobalInterceptors(new ResponseInterceptor());
    app.useGlobalFilters(new GlobalExceptionFilter());
    await app.listen(process.env.port ?? 3000);
    logger.log(`User Service is running on port ${process.env.port ?? 3000}`);
  }
  catch (err) {
    logger.error('Error starting User Service:', err);
  }
}
bootstrap();

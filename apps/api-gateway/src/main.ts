import { NestFactory } from '@nestjs/core';
import { ApiGatewayModule } from './api-gateway.module';
import { Logger } from '@nestjs/common';
import { GlobalExceptionFilter, ResponseInterceptor } from '@app/common';
import cookieParser from 'cookie-parser';

async function bootstrap() {
  const logger = new Logger(bootstrap.name);

  try{
    const app = await NestFactory.create(ApiGatewayModule);
    
    app.use(cookieParser());
    app.useGlobalInterceptors(new ResponseInterceptor());
    app.useGlobalFilters(new GlobalExceptionFilter());

    await app.listen(process.env.port ?? 3000);
    logger.log(`API Gateway is running on port ${process.env.port ?? 3000}`);
  }
  catch(err){
    logger.error('Error starting API Gateway:', err);
  }
}
bootstrap();

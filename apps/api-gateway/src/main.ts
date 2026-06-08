import { NestFactory } from '@nestjs/core';
import { ApiGatewayModule } from './api-gateway.module';
import { Logger } from '@nestjs/common';
import { GlobalExceptionFilter } from '@app/common';

async function bootstrap() {
  const logger = new Logger(bootstrap.name);

  try{
    const app = await NestFactory.create(ApiGatewayModule);
    
    app.useGlobalFilters(new GlobalExceptionFilter());

    await app.listen(process.env.port ?? 3000);
    logger.log(`API Gateway is running on port ${process.env.port ?? 3000}`);
  }
  catch(err){
    logger.error('Error starting API Gateway:', err);
  }
}
bootstrap();

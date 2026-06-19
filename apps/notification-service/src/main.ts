import { NestFactory } from '@nestjs/core';
import { NotificationServiceModule } from './notification-service.module';
import { GlobalExceptionFilter, ResponseInterceptor } from '@app/common';
import { Logger } from '@nestjs/common';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { registerKafkaServer } from './kafka/kafka.service';

async function bootstrap() {
  const logger = new Logger(bootstrap.name);
  try {
    const app = await NestFactory.create(NotificationServiceModule);

    app.useGlobalFilters(new GlobalExceptionFilter());
    app.useGlobalInterceptors(new ResponseInterceptor());

    registerKafkaServer(app);

    await app.startAllMicroservices();

    await app.listen(process.env.port ?? 3000);
    logger.log(`Notification service running on port: ${process.env.port ?? 3000}`)
  }
  catch (error) {
    console.log(error)
  }
}
bootstrap();

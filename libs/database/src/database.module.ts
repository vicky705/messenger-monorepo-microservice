import { Logger, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    ConfigModule,
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('mongodb_uri'),
        connectionFactory: (connection) => {
          const logger = new Logger('DATABASE');

          logger.log('MongoDB connected successfully');

          connection.on('disconnected', () => {
            logger.warn('MongoDB disconnected');
          });

          connection.on('reconnected', () => {
            logger.log('MongoDB reconnected');
          });

          connection.on('error', (error) => {
            logger.error('MongoDB connection error', error);
          });

          return connection;
        },
      }),
    })
  ]
})
export class DatabaseModule {}

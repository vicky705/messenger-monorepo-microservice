import { Global, Inject, Logger, Module, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ClientKafka, ClientsModule, Transport } from '@nestjs/microservices';
import { Partitioners } from 'kafkajs';
import { KAFKA_CLIENT } from '../kafka.constants';

@Global()
@Module({
    imports: [
        ClientsModule.registerAsync([
            {
                name: KAFKA_CLIENT,
                imports: [ConfigModule],
                inject: [ConfigService],
                useFactory: (configService: ConfigService) => ({
                    transport: Transport.KAFKA,
                    options: {
                        client: {
                            clientId: configService.get<string>('kafka_client_id', 'notification-service'),
                            brokers: configService.get<string>('kafka_broker_uri', 'localhost:9092').split(',')
                        },
                        consumer: {
                            groupId: configService.get<string>('kafka_group_id', 'notification-group')
                        },
                        createPartitioner: Partitioners.LegacyPartitioner,
                    }
                })
            }
        ])
    ],
    exports: [ClientsModule]
})
export class KafkaModule implements OnModuleInit, OnModuleDestroy {
    private readonly logger = new Logger(KafkaModule.name);

    constructor(
        @Inject(KAFKA_CLIENT)
        private readonly kafkaClient: ClientKafka,
    ) { }

    async onModuleInit() {
        try {
            this.logger.log('Kafka connecting...');
            await this.kafkaClient.connect();
            this.logger.log('Kafka connected successfully.');
        }
        catch (error) {
            this.logger.error(error)
        }
    }

    async onModuleDestroy() {
        try{
            await this.kafkaClient.close();
            this.logger.log('Kafka disconnected successfully.')
        }
        catch(error) {
            this.logger.error(error);
        }
    }
}

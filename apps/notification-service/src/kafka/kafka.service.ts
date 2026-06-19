import { INestApplication } from "@nestjs/common";
import { MicroserviceOptions, Transport } from "@nestjs/microservices";

export const registerKafkaServer = (app: INestApplication) => {
    app.connectMicroservice<MicroserviceOptions>({
        transport: Transport.KAFKA,
        options: {
            client: {
                clientId: process.env.kafka_client_id,
                brokers: process.env.kafka_broker_uri.split(','),
            },
            consumer: {
                groupId: process.env.kafka_group_id,
            },
        }
    })
}
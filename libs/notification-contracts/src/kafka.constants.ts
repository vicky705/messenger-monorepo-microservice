export enum TOPICS {
    INSTANT_NOTIFICATION = 'notification-topic-instant',
    BULK_NOTIFICATION = 'notification-topic-bulk'
}

export const KAFKA_TOPICS = [
    {
        topic: TOPICS.INSTANT_NOTIFICATION,
        partitions: 2,
        replicationFactor: 1
    },
    {
        topic: TOPICS.BULK_NOTIFICATION,
        partitions: 2,
        replicationFactor: 1
    }
];

export const KAFKA_CLIENT = 'KAFKA_CLIENT';
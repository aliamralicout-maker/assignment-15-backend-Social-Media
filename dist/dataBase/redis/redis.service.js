import { createClient } from "redis";
import { env } from "../../config/env.service.js";
export class DatabaseRedis {
    client;
    constructor() {
        this.client = createClient({ url: env.redisUrl });
        this.handlingConnection();
    }
    handlingConnection() {
        this.client.on('error', (error) => {
            console.log(error);
        });
    }
    connect() {
        this.client.connect;
        console.log({ message: "Redis Is Connected Successfully" });
    }
    export set = async ({ key, value, ttl = undefined }) => {
        if (typeof value !== 'string') {
            value = JSON.stringify(value);
        }
        return await redisClient.set(key, value, { EX: ttl });
    };
    export get = async ({ key }) => {
        const data = await redisClient.get(key);
        let result;
        try {
            result = JSON.parse(data);
        }
        catch {
            result = data;
        }
        return result;
    };
    export ttl = async ({ key }) => await redisClient.ttl(key);
    export exists = async ({ key }) => await redisClient.exists(key);
    export del = async ({ keys }) => await redisClient.del(keys);
    export keys = async ({ prefix }) => await redisClient.keys(`${prefix}`);
}
export const redisDatabaseConnection = new DatabaseRedis();

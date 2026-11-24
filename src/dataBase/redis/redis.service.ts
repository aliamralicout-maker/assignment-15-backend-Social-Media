import { createClient, type RedisClientType } from "redis";
import { env } from "../../config/env.service.js";




export class DatabaseRedis {

    private client: RedisClientType

    constructor() {
        this.client = createClient({ url: env.redisUrl as string })
        this.handlingConnection()
    }

    handlingConnection() {
        this.client.on('error', (error) => {
            console.log(error)
        })
    }

    async connect() {
        await this.client.connect()
        console.log({ message: "Redis Is Connected Successfully" })
    }

    async set({ key, value, ttl }: { key: string, value: unknown, ttl: number }) {
        const data = typeof value === 'string' ? value : JSON.stringify(value) ?? 'null';
        return await this.client.set(key, data, { EX: ttl });
    };

    async get({ key }: { key: string }) {
        const data = await this.client.get(key);
        if (data === null) return null;
        let result
        try {
            result = JSON.parse(data)
        } catch {
            result = data
        }
        return result
    }

    ttl = async ({ key }: { key: string }) => await this.client.ttl(key)
    exists = async ({ key }: { key: string }) => await this.client.exists(key)
    del = async ({ keys }: { keys: string }) => await this.client.del(keys)
    keys = async ({ prefix }: { prefix: string }) => await this.client.keys(`${prefix}`)
}


export const redisDatabaseConnection = new DatabaseRedis()
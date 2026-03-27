import Redis from "ioredis";
import { config } from "../config";
import { logger } from "../utils/logger";

class RedisManager {
  private client: Redis | null = null;

  async connect(): Promise<Redis> {
    if (this.client) return this.client;

    this.client = new Redis({
      host: config.redis.host,
      port: config.redis.port,
      password: config.redis.password || undefined,
      db: config.redis.db,
      retryStrategy: (times) => {
        if (times > 3) {
          logger.error("Redis connection failed after 3 retries");
          return null;
        }
        return Math.min(times * 100, 3000);
      },
    });

    this.client.on("error", (err) => {
      logger.error("Redis Client Error:", err);
    });

    this.client.on("connect", () => {
      logger.info("Redis connected successfully");
    });

    return this.client;
  }

  async disconnect(): Promise<void> {
    if (this.client) {
      await this.client.quit();
      this.client = null;
    }
  }

  getClient(): Redis {
    if (!this.client) {
      throw new Error("Redis not connected. Call connect() first.");
    }
    return this.client;
  }

  // Token blacklist methods
  async addToBlacklist(token: string, expiresIn: number): Promise<void> {
    const client = this.getClient();
    await client.setex(`blacklist:${token}`, expiresIn, "1");
  }

  async isBlacklisted(token: string): Promise<boolean> {
    const client = this.getClient();
    const result = await client.get(`blacklist:${token}`);
    return result !== null;
  }

  // Rate limiting methods
  async incrementRateLimit(key: string, windowMs: number): Promise<number> {
    const client = this.getClient();
    const pipeline = client.pipeline();

    pipeline.incr(key);
    pipeline.pexpire(key, windowMs);

    const results = await pipeline.exec();
    return results && results[0] ? (results[0][1] as number) : 0;
  }

  async getRateLimit(key: string): Promise<number> {
    const client = this.getClient();
    const value = await client.get(key);
    return value ? parseInt(value, 10) : 0;
  }
}

export const redis = new RedisManager();

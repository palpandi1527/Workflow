import IORedis from "ioredis";

export function createRedisConnection(redisUrl) {
  if (!redisUrl) return null;
  return new IORedis(redisUrl, { maxRetriesPerRequest: null });
}

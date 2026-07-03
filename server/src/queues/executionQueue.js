import { Queue } from "bullmq";
import { createRedisConnection } from "../config/redis.js";
import { env } from "../config/env.js";

const connection = createRedisConnection(env.redisUrl);
export const executionQueue = connection ? new Queue("executions", { connection }) : null;

export async function enqueueExecution(payload) {
  if (!executionQueue) return { mode: "memory", payload };
  return executionQueue.add("run", payload, { attempts: 3, backoff: { type: "exponential", delay: 2000 } });
}

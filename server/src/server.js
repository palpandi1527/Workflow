import http from "http";
import { connectDb } from "./config/db.js";
import { env } from "./config/env.js";
import { initSocket } from "./config/socket.js";
import { createApp } from "./app.js";
import { startQueueWorker } from "./queues/queueWorker.js";

await connectDb(env.mongoUri);

const app = createApp();
const server = http.createServer(app);
initSocket(server, env.clientUrl);
startQueueWorker();

server.listen(env.port, () => {
  console.log(`Agentflow_AI API listening on http://localhost:${env.port}`);
});

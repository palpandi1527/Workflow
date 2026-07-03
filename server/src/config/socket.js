import { Server } from "socket.io";

let io;

export function initSocket(server, clientUrl) {
  io = new Server(server, {
    cors: { origin: clientUrl, credentials: true }
  });

  io.on("connection", (socket) => {
    socket.on("execution:subscribe", (executionId) => socket.join(`execution:${executionId}`));
    socket.on("execution:unsubscribe", (executionId) => socket.leave(`execution:${executionId}`));
  });

  return io;
}

export function getIo() {
  return io;
}

export function emitExecutionEvent(executionId, event) {
  if (io) io.to(`execution:${executionId}`).emit("execution:event", { ...event, executionId });
}

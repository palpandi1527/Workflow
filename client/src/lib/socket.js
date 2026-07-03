import { io } from "socket.io-client";
import { SOCKET_URL } from "./constants";

let socket;

export function getSocket(token) {
  if (!socket) {
    socket = io(SOCKET_URL, {
      autoConnect: false,
      auth: { token }
    });
  }
  socket.auth = { token };
  return socket;
}

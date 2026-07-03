import { useEffect, useState } from "react";
import { executionService } from "../services/executionService";
import { useSocket } from "./useSocket";

export function useExecutionTimeline(executionId) {
  const socket = useSocket();
  const [events, setEvents] = useState([]);

  useEffect(() => {
    if (!executionId) return;
    executionService.timeline(executionId).then((data) => setEvents(data.logs || []));
  }, [executionId]);

  useEffect(() => {
    if (!executionId) return;
    socket.emit("execution:subscribe", executionId);
    const handler = (event) => {
      if (event.executionId === executionId) setEvents((prev) => [...prev, event]);
    };
    socket.on("execution:event", handler);
    return () => {
      socket.emit("execution:unsubscribe", executionId);
      socket.off("execution:event", handler);
    };
  }, [executionId, socket]);

  return events;
}

export async function scheduleRetry(payload) {
  return { scheduled: true, payload };
}

export async function sendNotification(userId: string, type: string, data: any) {
  console.log(`Sending notification to user ${userId} of type ${type} with data:`, data);
  // In a real app, integrate with Firebase Cloud Messaging or a WebSocket service
  return Promise.resolve();
}

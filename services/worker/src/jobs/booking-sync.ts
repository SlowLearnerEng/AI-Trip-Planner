import { Job } from 'bullmq';
import { sendNotification } from '../services/notificationService';

export default async function (job: Job) {
  console.log(`Syncing booking ${job.data.bookingId} with EMT...`);
  // In a real app, poll EMT for booking status
  const status = 'CONFIRMED'; // Mock status
  await sendNotification(job.data.userId, 'booking-update', { status });
  return { status };
}

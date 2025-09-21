import { Job } from 'bullmq';
import { sendNotification } from '../services/notificationService';

export default async function (job: Job) {
  console.log(`Checking itinerary ${job.data.itineraryId} for updates...`);
  // In a real app, re-evaluate itinerary based on weather/traffic/events
  const changes = { weather: 'Sunny' }; // Mock changes
  await sendNotification(job.data.userId, 'itinerary-update', changes);
  return changes;
}

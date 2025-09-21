import { Worker, Queue } from 'bullmq';
import connection from './config/redis';
import itineraryCheck from './jobs/itinerary-check';
import bookingSync from './jobs/booking-sync';

if (connection) {
  const queue = new Queue('trip-jobs', { connection });

  const worker = new Worker('trip-jobs', async job => {
    switch (job.name) {
      case 'itinerary-check':
        return await itineraryCheck(job);
      case 'booking-sync':
        return await bookingSync(job);
      default:
        throw new Error(`Unknown job name: ${job.name}`);
    }
  }, { connection });

  console.log('Worker is running and connected to Redis');

  // Add some jobs for testing
  queue.add('itinerary-check', { itineraryId: '123', userId: 'user1' }, { repeat: { every: 60000 } });
  queue.add('booking-sync', { bookingId: '456', userId: 'user1' }, { repeat: { every: 300000 } });

} else {
  console.log('Running in simulator mode. No Redis connection.');
  setInterval(() => {
    console.log('Simulating itinerary-check job...');
    itineraryCheck({ data: { itineraryId: 'sim-123', userId: 'sim-user1' } } as any);
  }, 60000);
}
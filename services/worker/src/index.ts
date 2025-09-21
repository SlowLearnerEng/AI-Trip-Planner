import { Worker } from 'bullmq';

const worker = new Worker('trip-adjustments', async job => {
  console.log(`Processing job ${job.id} with data:`, job.data);
  // Add job processing logic here
});

console.log('Worker is running');

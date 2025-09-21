import Redis from 'ioredis';

let connection;

if (process.env.REDIS_URL) {
  connection = new Redis(process.env.REDIS_URL);
} else {
  console.log('REDIS_URL not found, using simulator mode.');
}

export default connection;

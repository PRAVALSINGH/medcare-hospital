
const { Redis } = require('ioredis');

const redis = new Redis({
  host: process.env.REDIS_HOST || '127.0.0.1',
  port: Number(process.env.REDIS_PORT) || 6379,

  maxRetriesPerRequest: 1,

  retryStrategy(times) {
    return Math.min(times * 500, 2000);
  }
});

// Redis connection events
redis.on('connect', () => {
  console.log('Redis: Connecting...');
});

redis.on('ready', () => {
  console.log('Redis: Connected and ready');
});

redis.on('error', (error) => {
  console.error('Redis Error:', error.message);
});

module.exports = redis;

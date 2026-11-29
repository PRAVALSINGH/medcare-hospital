const Redis = require('ioredis');

const redisOptions = {
  maxRetriesPerRequest: 1,

  retryStrategy(times) {
    return Math.min(times * 500, 2000);
  }
};

let redis;

if (process.env.REDIS_URL) {
  // Production: Upstash Redis
  redis = new Redis(process.env.REDIS_URL, redisOptions);
} else {
  // Local development: Local Redis
  redis = new Redis({
    host: process.env.REDIS_HOST || '127.0.0.1',
    port: Number(process.env.REDIS_PORT) || 6379,
    ...redisOptions
  });
}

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
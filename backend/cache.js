const Redis = require('ioredis');
const crypto = require('crypto');

const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';
const CACHE_TTL = 10 * 60;

class CacheService {
  constructor() {
    this.client = null;
    this.connected = false;
    this.init();
  }

  init() {
    try {
      this.client = new Redis(REDIS_URL, {
        enableOfflineQueue: true,
        maxRetriesPerRequest: 3,
        retryDelayOnFailover: 1000,
        reconnectOnError: (err) => {
          const targetError = 'READONLY';
          if (err.message.includes(targetError)) {
            return true;
          }
          return false;
        }
      });

      this.client.on('connect', () => {
        console.log('Redis connected successfully');
        this.connected = true;
      });

      this.client.on('error', (err) => {
        console.warn('Redis connection error:', err.message);
        this.connected = false;
      });

      this.client.on('close', () => {
        console.warn('Redis connection closed');
        this.connected = false;
      });
    } catch (err) {
      console.warn('Failed to initialize Redis:', err.message);
      this.connected = false;
    }
  }

  generateKey(symptoms) {
    const sorted = [...symptoms].sort().join('|');
    return `diagnosis:${crypto.createHash('md5').update(sorted).digest('hex')}`;
  }

  async get(key) {
    if (!this.connected || !this.client) {
      return null;
    }
    try {
      const data = await this.client.get(key);
      if (data) {
        return JSON.parse(data);
      }
      return null;
    } catch (err) {
      console.warn('Redis get error:', err.message);
      return null;
    }
  }

  async set(key, value, ttl = CACHE_TTL) {
    if (!this.connected || !this.client) {
      return false;
    }
    try {
      const serialized = JSON.stringify(value);
      await this.client.set(key, serialized, 'EX', ttl);
      return true;
    } catch (err) {
      console.warn('Redis set error:', err.message);
      return false;
    }
  }

  async getDiagnosis(symptoms) {
    const key = this.generateKey(symptoms);
    const cached = await this.get(key);
    if (cached) {
      cached.fromCache = true;
    }
    return cached;
  }

  async setDiagnosis(symptoms, result) {
    const key = this.generateKey(symptoms);
    const cacheResult = { ...result, fromCache: true };
    return await this.set(key, cacheResult);
  }

  async clear(key) {
    if (!this.connected || !this.client) {
      return false;
    }
    try {
      await this.client.del(key);
      return true;
    } catch (err) {
      console.warn('Redis clear error:', err.message);
      return false;
    }
  }

  async clearAll() {
    if (!this.connected || !this.client) {
      return false;
    }
    try {
      const keys = await this.client.keys('diagnosis:*');
      if (keys.length > 0) {
        await this.client.del(...keys);
      }
      return true;
    } catch (err) {
      console.warn('Redis clearAll error:', err.message);
      return false;
    }
  }

  async getStats() {
    if (!this.connected || !this.client) {
      return { connected: false };
    }
    try {
      const keys = await this.client.keys('diagnosis:*');
      const info = await this.client.info();
      return {
        connected: true,
        cacheCount: keys.length,
        info
      };
    } catch (err) {
      return { connected: false, error: err.message };
    }
  }

  isConnected() {
    return this.connected;
  }

  isCacheConnected() {
    return this.connected;
  }
}

module.exports = new CacheService();

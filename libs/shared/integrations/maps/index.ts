import { Client } from '@googlemaps/google-maps-services-js';
import LRUCache from 'lru-cache';

const mapsClient = new Client({});
const cache = new LRUCache<string, any>({ max: 100, ttl: 1000 * 60 * 60 }); // 1-hour TTL

async function fetchFromApi(apiCall: Function) {
  const cacheKey = JSON.stringify(apiCall.arguments);
  if (cache.has(cacheKey)) {
    return cache.get(cacheKey);
  }

  try {
    const response = await apiCall();
    cache.set(cacheKey, response.data);
    return response.data;
  } catch (e) {
    console.error(e.response.data.error_message);
    throw new Error('Failed to fetch from Google Maps API');
  }
}

export const geocode = (address: string) => fetchFromApi(() => mapsClient.geocode({ params: { address, key: process.env.NEXT_PUBLIC_MAPS_API_KEY! } }));
export const directions = (origin: string, destination: string) => fetchFromApi(() => mapsClient.directions({ params: { origin, destination, key: process.env.NEXT_PUBLIC_MAPS_API_KEY! } }));

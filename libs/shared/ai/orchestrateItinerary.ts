import { getItinerary } from './vertexAdapter';

export async function orchestrateItinerary(preferences) {
  const prompt = `Generate a trip itinerary for the following preferences: ${JSON.stringify(preferences)}. Respond with JSON.`;
  const itinerary = await getItinerary(prompt);
  // In a real app, you would add more logic here, e.g., save to DB
  return itinerary;
}

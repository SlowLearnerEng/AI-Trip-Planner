import { VertexAI } from '@google-cloud/vertexai';

const mockItinerary = {
  destination: 'Mock Goa, India',
  duration: 3,
  days: [
    { day: 1, title: 'Beach Day', activities: ['Breakfast', 'Beach', 'Lunch', 'Watersports', 'Dinner'] },
    { day: 2, title: 'South Goa', activities: ['Churches', 'Lunch', 'Panjim', 'Cruise'] },
    { day: 3, title: 'Departure', activities: ['Shopping', 'Airport'] },
  ]
};

async function generateItineraryWithVertexAI(prompt: string) {
  const vertex_ai = new VertexAI({project: process.env.FIREBASE_PROJECT_ID, location: 'us-central1'});

  const generativeModel = vertex_ai.getGenerativeModel({
    model: 'gemini-1.5-flash-001',
  });

  const resp = await generativeModel.generateContent([prompt]);
  const content = resp.response.candidates[0].content.parts[0].text;
  return JSON.parse(content);
}

export async function getItinerary(prompt: string) {
  if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
    return await generateItineraryWithVertexAI(prompt);
  } else {
    console.log('GOOGLE_APPLICATION_CREDENTIALS not found, using mock itinerary.');
    return mockItinerary;
  }
}

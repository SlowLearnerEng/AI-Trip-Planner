import { generateItinerary } from '../integrations/vertex/orchestrator';

describe('Vertex AI Integration', () => {
  it('should return a mock itinerary without credentials', async () => {
    const itinerary = await generateItinerary({});
    expect(itinerary.destination).toBe('Mock Goa, India');
  });
});

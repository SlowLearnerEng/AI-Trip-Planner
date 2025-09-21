import request from 'supertest';
import app from '../src/index';

describe('POST /api/v1/itinerary/generate', () => {
  it('should generate a mock itinerary without cloud credentials', async () => {
    const response = await request(app)
      .post('/api/v1/itinerary/generate')
      .send({
        destination: 'Goa, India',
        startDate: '2025-10-15',
        endDate: '2025-10-18',
        budget: 5000,
        interests: ['beach', 'food'],
        travelers: 2,
      });

    expect(response.status).toBe(201);
    expect(response.body.destination).toBe('Mock Goa, India');
  });

  it('should return 400 for invalid input', async () => {
    const response = await request(app)
      .post('/api/v1/itinerary/generate')
      .send({ destination: 'Goa, India' }); // Missing fields

    expect(response.status).toBe(400);
  });
});

import request from 'supertest';
import app from '../src/index';

describe('End-to-End Booking Flow', () => {
  it('should generate an itinerary and book it with a sandbox payment', async () => {
    // 1. Generate Itinerary
    const itineraryResponse = await request(app)
      .post('/api/v1/itinerary/generate')
      .send({
        destination: 'Goa, India',
        startDate: '2025-10-15',
        endDate: '2025-10-18',
        budget: 5000,
        interests: ['beach', 'food'],
        travelers: 2,
      });

    expect(itineraryResponse.status).toBe(201);
    const itineraryId = itineraryResponse.body.id;

    // 2. Book Itinerary
    const bookingResponse = await request(app)
      .post('/api/v1/book')
      .send({
        itineraryId,
        userDetails: { name: 'Test User', email: 'test@example.com' },
        paymentToken: 'test-token',
      });

    expect(bookingResponse.status).toBe(201);
    expect(bookingResponse.body.booking.status).toBe('CONFIRMED');
    expect(bookingResponse.body.order.id).toContain('mock_order');
  });
});

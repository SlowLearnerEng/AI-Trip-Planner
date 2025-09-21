import { Trip, Booking } from '../src';

describe('Shared Types', () => {
  it('should have a Trip type', () => {
    const trip: Trip = { id: '1', destination: 'Goa', startDate: new Date(), endDate: new Date(), userId: 'user1' };
    expect(trip.id).toBe('1');
  });

  it('should have a Booking type', () => {
    const booking: Booking = { id: '1', tripId: 'trip1', type: 'FLIGHT', details: {} };
    expect(booking.id).toBe('1');
  });
});

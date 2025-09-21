import { geocode } from '../integrations/maps';

// This is a basic test that checks if the function runs without errors.
// A real test would require mocking the Google Maps API.
describe('Maps Integration', () => {
  it('should call geocode without throwing an error', async () => {
    await expect(geocode('Goa, India')).resolves.not.toThrow();
  });
});

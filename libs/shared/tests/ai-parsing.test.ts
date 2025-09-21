const mockApiResponse = `{
  "destination": "Goa, India",
  "duration": 3,
  "days": [
    { "day": 1, "title": "Beach Day", "activities": ["Breakfast", "Beach"] },
    { "day": 2, "title": "South Goa", "activities": ["Churches", "Lunch"] }
  ]
}`;

describe('AI Output Parsing', () => {
  it('should parse a valid JSON response', () => {
    const parsed = JSON.parse(mockApiResponse);
    expect(parsed.destination).toBe('Goa, India');
    expect(parsed.days.length).toBe(2);
  });
});

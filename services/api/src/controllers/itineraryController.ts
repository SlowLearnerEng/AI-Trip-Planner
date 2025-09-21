import { Request, Response } from 'express';
import { orchestrateItinerary } from '../../../../libs/shared/ai/orchestrateItinerary';
import db from '../config/firebase';
import { generateItinerarySchema } from '../utils/validation';

export const generateItinerary = async (req: Request, res: Response) => {
  const { error, value } = generateItinerarySchema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }

  try {
    const itinerary = await orchestrateItinerary(value);
    const itineraryId = `itinerary-${Date.now()}`;
    await db.collection('itineraries').doc(itineraryId).set(itinerary);
    res.status(201).json({ id: itineraryId, ...itinerary });
  } catch (err) {
    res.status(500).json({ error: 'Failed to generate itinerary' });
  }
};

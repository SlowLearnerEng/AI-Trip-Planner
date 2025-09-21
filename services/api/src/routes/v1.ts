import { Router } from 'express';
import { generateItinerary } from '../controllers/itineraryController';
import { bookItinerary, verifyPayment } from '../controllers/bookingController';
import { getHealth } from '../controllers/healthController';

const router = Router();

router.post('/itinerary/generate', generateItinerary);
router.post('/book', bookItinerary);
router.post('/webhook/payment', verifyPayment);
router.get('/healthz', getHealth);

export default router;

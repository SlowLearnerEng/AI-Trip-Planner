import { Request, Response } from 'express';
import { emtRemoteAdapter, emtMockAdapter } from '../connectors/emt';
import { createOrder, verifySignature } from '../services/paymentService';
import { bookItinerarySchema } from '../utils/validation';

export const bookItinerary = async (req: Request, res: Response) => {
  const { error, value } = bookItinerarySchema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }

  try {
    const adapter = emtRemoteAdapter || emtMockAdapter;
    const bookingResult = await adapter.book(value);
    const order = await createOrder(bookingResult.breakdown.reduce((acc, item) => acc + item.amount, 0));
    res.status(201).json({ booking: bookingResult, order });
  } catch (err) {
    res.status(500).json({ error: 'Booking failed' });
  }
};

export const verifyPayment = (req: Request, res: Response) => {
  const { order_id, payment_id, razorpay_signature } = req.body;
  if (verifySignature(order_id, payment_id, razorpay_signature)) {
    // In a real app, update booking status in DB
    res.status(200).json({ status: 'success' });
  } else {
    res.status(400).json({ status: 'failure' });
  }
};

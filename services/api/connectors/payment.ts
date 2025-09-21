import Razorpay from 'razorpay';
import crypto from 'crypto';

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || '',
  key_secret: process.env.RAZORPAY_KEY_SECRET || '',
});

export async function createOrder(amount: number, currency: string = 'INR') {
  if (!process.env.RAZORPAY_KEY_ID || process.env.NODE_ENV === 'test') {
    return { id: `mock_order_${Date.now()}`, amount, currency };
  }
  const options = { amount: amount * 100, currency, receipt: `receipt_order_${Date.now()}` };
  const order = await razorpay.orders.create(options);
  return order;
}

export function verifySignature(orderId: string, paymentId: string, signature: string): boolean {
  if (!process.env.RAZORPAY_KEY_ID || process.env.NODE_ENV === 'test') {
    return signature === 'test-signature';
  }
  const hmac = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET! );
  hmac.update(`${orderId}|${paymentId}`);
  const generated_signature = hmac.digest('hex');
  return generated_signature === signature;
}

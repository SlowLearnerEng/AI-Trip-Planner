interface BookingDetails {
  itineraryId: string;
  userDetails: any;
  paymentToken: string;
}

interface BookingConfirmation {
  bookingId: string;
  status: 'PENDING' | 'CONFIRMED' | 'FAILED';
  provider: string;
  breakdown: { type: string; amount: number }[];
}

export interface EmtAdapter {
  book(details: BookingDetails): Promise<BookingConfirmation>;
}

class EmtRemoteAdapter implements EmtAdapter {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async book(details: BookingDetails): Promise<BookingConfirmation> {
    // In a real app, call the EMT REST API
    console.log('Calling EMT API...');
    await new Promise(resolve => setTimeout(resolve, 1500));
    return {
      bookingId: `emt-${Date.now()}`,
      status: 'CONFIRMED',
      provider: 'EMT',
      breakdown: [{ type: 'FLIGHT', amount: 8000 }, { type: 'HOTEL', amount: 2000 }],
    };
  }
}

class EmtMockAdapter implements EmtAdapter {
  async book(details: BookingDetails): Promise<BookingConfirmation> {
    console.log('Using mock EMT adapter...');
    await new Promise(resolve => setTimeout(resolve, 500));
    return {
      bookingId: `mock-${Date.now()}`,
      status: 'CONFIRMED',
      provider: 'MockEMT',
      breakdown: [{ type: 'FLIGHT', amount: 7500 }, { type: 'HOTEL', amount: 1900 }],
    };
  }
}

export const emtRemoteAdapter = process.env.EMT_API_KEY ? new EmtRemoteAdapter(process.env.EMT_API_KEY) : null;
export const emtMockAdapter = new EmtMockAdapter();

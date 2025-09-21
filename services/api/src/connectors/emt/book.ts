interface BookingDetails {
  itineraryId: string;
  userDetails: any;
  paymentToken: string;
}

async function bookWithEmtApi(details: BookingDetails) {
  // Simulate API call latency
  await new Promise(resolve => setTimeout(resolve, 1500));
  return { bookingId: `emt-${Date.now()}`, status: 'CONFIRMED', price: 10000 };
}

async function bookWithMockAdapter(details: BookingDetails) {
  // Simulate mock booking latency
  await new Promise(resolve => setTimeout(resolve, 500));
  return { bookingId: `mock-${Date.now()}`, status: 'CONFIRMED', price: 9500 };
}

export async function book(details: BookingDetails) {
  if (process.env.EMT_API_KEY) {
    return await bookWithEmtApi(details);
  } else {
    console.log('EMT_API_KEY not found, using mock booking adapter.');
    return await bookWithMockAdapter(details);
  }
}

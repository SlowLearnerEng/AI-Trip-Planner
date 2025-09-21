export default function AccountPage() {
  // Mock user data
  const user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
  };

  const bookings = [
    { id: 'booking-1', trip: 'Goa, India', date: '2025-10-15' },
    { id: 'booking-2', trip: 'Kerala, India', date: '2025-12-20' },
  ];

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-8">My Account</h1>
      
      <div className="bg-white shadow-md rounded-lg p-6 mb-8">
        <h2 className="text-2xl font-bold mb-4">Profile</h2>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
      </div>

      <div className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4">My Bookings</h2>
        <ul className="space-y-4">
          {bookings.map(booking => (
            <li key={booking.id} className="border-b pb-2">
              <p className="font-bold">{booking.trip}</p>
              <p className="text-sm text-gray-600">Booking Date: {booking.date}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

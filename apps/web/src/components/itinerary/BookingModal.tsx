export default function BookingModal({ onClose }) {
  const handleBooking = async () => {
    // Mock booking flow
    alert('Connecting to booking service...');
    // In a real app, call the /api/book endpoint
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Secure Booking</h2>
        <p className="mb-4">You are being redirected to our secure payment partner to complete the booking.</p>
        {/* Payment form would go here */}
        <div className="flex justify-end gap-4 mt-8">
          <button onClick={onClose} className="text-gray-600">Cancel</button>
          <button onClick={handleBooking} className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg">Proceed to Payment</button>
        </div>
      </div>
    </div>
  );
}

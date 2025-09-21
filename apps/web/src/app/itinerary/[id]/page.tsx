'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import MapView from '@/components/itinerary/MapView';
import BookingModal from '@/components/itinerary/BookingModal';
import DayPlan from '@/components/itinerary/DayPlan';

// Mock data for offline fallback
const mockItinerary = {
  id: 'mock-123',
  destination: 'Goa, India',
  duration: 3,
  days: [
    { day: 1, title: 'Beach Day', activities: ['Breakfast at hotel', 'Visit Calangute Beach', 'Lunch at a beach shack', 'Watersports', 'Dinner'] },
    { day: 2, title: 'South Goa Exploration', activities: ['Visit Old Goa churches', 'Lunch', 'Explore Panjim', 'Sunset cruise'] },
    { day: 3, title: 'Departure', activities: ['Souvenir shopping', 'Depart for airport'] },
  ]
};

export default function ItineraryPage() {
  const params = useParams();
  const [itinerary, setItinerary] = useState(null);
  const [isBooking, setIsBooking] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchItinerary = async () => {
      try {
        const response = await fetch(`/api/v1/itinerary/${params.id}`);
        if (!response.ok) {
          throw new Error('Failed to fetch itinerary');
        }
        const data = await response.json();
        setItinerary(data);
      } catch (err) {
        console.error(err);
        setError(err.message);
        setItinerary(mockItinerary); // Fallback to mock data
      }
    };

    if (params.id) {
      fetchItinerary();
    }
  }, [params.id]);

  if (error && !itinerary) {
    return <div className="text-center text-red-500">Error: {error}</div>;
  }

  if (!itinerary) {
    return <div className="text-center">Loading...</div>;
  }

  return (
    <div className="container mx-auto p-4">
      {error && <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 mb-4" role="alert"><p>Could not load live data. Showing a sample itinerary.</p></div>}
      <h1 className="text-3xl font-bold mb-4">Your Trip to {itinerary.destination}</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          {itinerary.days.map(day => (
            <DayPlan key={day.day} day={day} />
          ))}
        </div>
        <div>
          <div className="sticky top-4">
            <MapView />
            <button 
              onClick={() => setIsBooking(true)} 
              className="mt-4 w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full">
              Book with EMT
            </button>
          </div>
        </div>
      </div>

      {isBooking && <BookingModal onClose={() => setIsBooking(false)} />}
    </div>
  );
}

import { useTranslation } from 'react-i18next';

export default function Home() {
  // const { t } = useTranslation();

  return (
    <main className="container mx-auto p-4">
      <div className="text-center my-8">
        <h1 className="text-4xl font-bold">Your Next Adventure Awaits</h1>
        <p className="text-xl text-gray-600">AI-Powered Trip Planning</p>
      </div>

      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-8">
        <form>
          <div className="mb-4">
            <label htmlFor="destination" className="block text-gray-700 font-bold mb-2">Destination</label>
            <input type="text" id="destination" className="w-full px-3 py-2 border rounded-lg" placeholder="e.g., Goa, India" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="start-date" className="block text-gray-700 font-bold mb-2">Start Date</label>
              <input type="date" id="start-date" className="w-full px-3 py-2 border rounded-lg" />
            </div>
            <div>
              <label htmlFor="end-date" className="block text-gray-700 font-bold mb-2">End Date</label>
              <input type="date" id="end-date" className="w-full px-3 py-2 border rounded-lg" />
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="budget" className="block text-gray-700 font-bold mb-2">Budget (per person)</label>
            <input type="number" id="budget" className="w-full px-3 py-2 border rounded-lg" placeholder="e.g., 5000" />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 font-bold mb-2">Themes</label>
            <div className="flex flex-wrap gap-2">
              <button type="button" className="px-4 py-2 bg-gray-200 rounded-full">Heritage</button>
              <button type="button" className="px-4 py-2 bg-gray-200 rounded-full">Nightlife</button>
              <button type="button" className="px-4 py-2 bg-gray-200 rounded-full">Adventure</button>
              <button type="button" className="px-4 py-2 bg-gray-200 rounded-full">Food</button>
            </div>
          </div>

          <div className="text-center">
            <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full">
              Plan My Trip
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
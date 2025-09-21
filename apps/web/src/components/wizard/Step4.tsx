export default function Step4({ prevStep, generateItinerary, preferences }) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Confirm Your Choices</h2>
      <div className="bg-gray-100 p-4 rounded-lg">
        <pre>{JSON.stringify(preferences, null, 2)}</pre>
      </div>
      <div className="flex justify-between mt-8">
        <button onClick={prevStep} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-full">Back</button>
        <button onClick={generateItinerary} className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-full">Generate Itinerary</button>
      </div>
    </div>
  );
}

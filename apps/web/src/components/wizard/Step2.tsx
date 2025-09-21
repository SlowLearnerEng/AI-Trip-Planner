import BudgetInput from '@/components/common/BudgetInput';

export default function Step2({ nextStep, prevStep, updatePreferences }) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Trip Details</h2>
      <div className="mb-4">
        <label className="block text-gray-700 font-bold mb-2">Trip Duration (days)</label>
        <input type="number" className="w-full px-3 py-2 border rounded-lg" onChange={(e) => updatePreferences({ duration: e.target.value })} />
      </div>
      <div className="mb-4">
        <BudgetInput onBudgetChange={(budget) => updatePreferences({ budget })} />
      </div>
      <div className="flex justify-between">
        <button onClick={prevStep} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-full">Back</button>
        <button onClick={nextStep} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full">Next</button>
      </div>
    </div>
  );
}

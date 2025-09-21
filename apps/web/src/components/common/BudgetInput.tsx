export default function BudgetInput({ onBudgetChange }) {
  return (
    <div>
      <label className="block text-gray-700 font-bold mb-2">Budget (per person)</label>
      <div className="flex">
        <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
          INR
        </span>
        <input
          type="number"
          className="flex-1 block w-full rounded-none rounded-r-md sm:text-sm border-gray-300"
          placeholder="e.g., 5000"
          onChange={(e) => onBudgetChange(e.target.value)}
        />
      </div>
    </div>
  );
}

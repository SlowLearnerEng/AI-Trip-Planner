export default function DayPlan({ day }) {
  return (
    <div className="mb-8">
      <h3 className="text-xl font-bold border-b-2 border-blue-500 pb-2 mb-4">Day {day.day}: {day.title}</h3>
      <ul className="list-disc list-inside space-y-2">
        {day.activities.map((activity, index) => (
          <li key={index}>{activity}</li>
        ))}
      </ul>
    </div>
  );
}

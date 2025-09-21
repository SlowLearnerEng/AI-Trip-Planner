import PreferenceChip from '@/components/common/PreferenceChip';

export default function Step1({ nextStep, updatePreferences }) {
  const handleSelect = (theme) => {
    updatePreferences({ theme });
    nextStep();
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">What's your travel style?</h2>
      <div className="flex flex-wrap gap-4">
        <PreferenceChip label="Heritage" onSelect={() => handleSelect('heritage')} />
        <PreferenceChip label="Nightlife" onSelect={() => handleSelect('nightlife')} />
        <PreferenceChip label="Adventure" onSelect={() => handleSelect('adventure')} />
        <PreferenceChip label="Food" onSelect={() => handleSelect('food')} />
      </div>
    </div>
  );
}

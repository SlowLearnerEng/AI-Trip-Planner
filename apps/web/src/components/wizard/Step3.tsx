import { useState } from 'react';
import PreferenceChip from '@/components/common/PreferenceChip';

export default function Step3({ nextStep, prevStep, updatePreferences }) {
  const interests = ['History', 'Art & Culture', 'Shopping', 'Outdoors', 'Relaxation'];
  const [selectedInterests, setSelectedInterests] = useState([]);

  const handleInterestToggle = (interest) => {
    const newInterests = selectedInterests.includes(interest)
      ? selectedInterests.filter(i => i !== interest)
      : [...selectedInterests, interest];
    setSelectedInterests(newInterests);
    updatePreferences({ interests: newInterests });
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Tell us your interests</h2>
      <div className="flex flex-wrap gap-4">
        {interests.map(interest => (
          <PreferenceChip 
            key={interest} 
            label={interest} 
            onSelect={() => handleInterestToggle(interest)}
            selected={selectedInterests.includes(interest)}
          />
        ))}
      </div>
      <div className="flex justify-between mt-8">
        <button onClick={prevStep} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-full">Back</button>
        <button onClick={nextStep} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full">Next</button>
      </div>
    </div>
  );
}

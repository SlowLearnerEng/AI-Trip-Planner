'use client';

import { useState } from 'react';
import WizardStepper from '@/components/wizard/WizardStepper';
import Step1 from '@/components/wizard/Step1';
import Step2 from '@/components/wizard/Step2';
import Step3 from '@/components/wizard/Step3';
import Step4 from '@/components/wizard/Step4';

export default function WizardPage() {
  const [step, setStep] = useState(1);
  const [preferences, setPreferences] = useState({});

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const updatePreferences = (newPrefs) => {
    setPreferences({ ...preferences, ...newPrefs });
  };

  const generateItinerary = async () => {
    // Mock API call for now
    console.log('Generating itinerary with:', preferences);
    // In a real app, you would redirect to the itinerary page
    // router.push(`/itinerary/${response.data.id}`);
  };

  return (
    <div className="container mx-auto p-4">
      <WizardStepper currentStep={step} />
      <div className="mt-8">
        {step === 1 && <Step1 nextStep={nextStep} updatePreferences={updatePreferences} />}
        {step === 2 && <Step2 nextStep={nextStep} prevStep={prevStep} updatePreferences={updatePreferences} />}
        {step === 3 && <Step3 nextStep={nextStep} prevStep={prevStep} updatePreferences={updatePreferences} />}
        {step === 4 && <Step4 prevStep={prevStep} generateItinerary={generateItinerary} preferences={preferences} />}
      </div>
    </div>
  );
}

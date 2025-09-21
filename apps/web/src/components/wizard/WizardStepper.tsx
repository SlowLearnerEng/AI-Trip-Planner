interface WizardStepperProps {
  currentStep: number;
}

export default function WizardStepper({ currentStep }: WizardStepperProps) {
  const steps = ['Preferences', 'Details', 'Interests', 'Confirm'];

  return (
    <div className="flex justify-between items-center border-b pb-4">
      {steps.map((step, index) => (
        <div key={index} className="flex items-center">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center ${index + 1 <= currentStep ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}>
            {index + 1}
          </div>
          <div className={`ml-2 ${index + 1 <= currentStep ? 'font-bold' : ''}`}>{step}</div>
        </div>
      ))}
    </div>
  );
}

import { render, screen } from '@testing-library/react';
import WizardStepper from '@/components/wizard/WizardStepper';

describe('WizardStepper', () => {
  it('renders all steps', () => {
    render(<WizardStepper currentStep={1} />);
    expect(screen.getByText('Preferences')).toBeInTheDocument();
    expect(screen.getByText('Details')).toBeInTheDocument();
    expect(screen.getByText('Interests')).toBeInTheDocument();
    expect(screen.getByText('Confirm')).toBeInTheDocument();
  });

  it('highlights the current step', () => {
    render(<WizardStepper currentStep={2} />);
    const step1 = screen.getByText('Preferences').previousSibling;
    const step2 = screen.getByText('Details').previousSibling;
    expect(step1).toHaveClass('bg-blue-500');
    expect(step2).toHaveClass('bg-blue-500');
  });
});

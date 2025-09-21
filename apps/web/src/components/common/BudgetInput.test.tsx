import { render, screen, fireEvent } from '@testing-library/react';
import BudgetInput from '@/components/common/BudgetInput';

describe('BudgetInput', () => {
  it('renders the input', () => {
    render(<BudgetInput onBudgetChange={() => {}} />);
    expect(screen.getByPlaceholderText('e.g., 5000')).toBeInTheDocument();
  });

  it('calls onBudgetChange with the correct value', () => {
    const handleChange = jest.fn();
    render(<BudgetInput onBudgetChange={handleChange} />);
    const input = screen.getByPlaceholderText('e.g., 5000');
    fireEvent.change(input, { target: { value: '10000' } });
    expect(handleChange).toHaveBeenCalledWith('10000');
  });
});

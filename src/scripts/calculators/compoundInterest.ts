import type { CalculatorConfig } from '../../types/config';
import type { CalculatorOutput, CalculatorValues } from './types';

export function calculate(values: CalculatorValues, _config: CalculatorConfig): CalculatorOutput {
  const principal = Number(values.principal);
  const monthly = Number(values.monthly);
  const annualRate = Number(values.annualRate) / 100;
  const years = Number(values.years);
  const months = Math.max(0, Math.round(years * 12));
  const monthlyRate = annualRate / 12;

  let balance = principal;
  for (let month = 0; month < months; month += 1) {
    balance = balance * (1 + monthlyRate) + monthly;
  }

  const contributions = principal + monthly * months;
  const interest = balance - contributions;

  return {
    finalAmount: balance,
    contributions,
    interest,
  };
}

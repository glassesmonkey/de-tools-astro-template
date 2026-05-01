import type { CalculatorConfig } from '../../types/config';
import type { CalculatorOutput, CalculatorValues } from './types';

export function calculate(values: CalculatorValues, _config: CalculatorConfig): CalculatorOutput {
  const base = Number(values.base);
  const percent = Number(values.percent);
  const value = base * percent / 100;
  const total = base + value;
  return { value, total };
}

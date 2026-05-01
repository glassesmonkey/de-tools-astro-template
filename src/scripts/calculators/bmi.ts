import type { CalculatorConfig } from '../../types/config';
import type { CalculatorOutput, CalculatorValues } from './types';

export function calculate(values: CalculatorValues, _config: CalculatorConfig): CalculatorOutput {
  const weight = Number(values.weight);
  const heightCm = Number(values.height);
  const heightM = heightCm / 100;
  const bmi = weight / (heightM * heightM);

  let category = 'Normalbereich';
  if (bmi < 18.5) category = 'Untergewicht';
  else if (bmi < 25) category = 'Normalgewicht';
  else if (bmi < 30) category = 'Übergewicht';
  else category = 'Adipositas';

  return { bmi, category };
}

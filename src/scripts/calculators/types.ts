import type { CalculatorConfig } from '../../types/config';

export type CalculatorValues = Record<string, number | string>;
export type CalculatorOutput = Record<string, number | string>;

export interface CalculatorModule {
  calculate(values: CalculatorValues, config: CalculatorConfig): CalculatorOutput;
}

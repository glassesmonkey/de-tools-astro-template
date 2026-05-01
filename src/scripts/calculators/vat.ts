import type { CalculatorConfig } from '../../types/config';
import type { CalculatorOutput, CalculatorValues } from './types';

export function calculate(values: CalculatorValues, _config: CalculatorConfig): CalculatorOutput {
  const amount = Number(values.amount);
  const rate = Number(values.rate);
  const mode = String(values.mode || 'netToGross');
  const factor = 1 + rate / 100;

  if (mode === 'grossToNet') {
    const gross = amount;
    const net = gross / factor;
    const vat = gross - net;
    return { net, vat, gross };
  }

  const net = amount;
  const vat = net * (rate / 100);
  const gross = net + vat;
  return { net, vat, gross };
}

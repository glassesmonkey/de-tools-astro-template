import type { CalculatorConfig, CalculatorField, CalculatorResult } from '../types/config';
import type { CalculatorModule, CalculatorValues } from './calculators/types';

const calculatorModules = {
  vat: () => import('./calculators/vat'),
  percentage: () => import('./calculators/percentage'),
  bmi: () => import('./calculators/bmi'),
  compoundInterest: () => import('./calculators/compoundInterest'),
} satisfies Record<CalculatorConfig['type'], () => Promise<CalculatorModule>>;

const initialized = new WeakSet<Element>();

initAllWidgets();

document.addEventListener('astro:page-load', initAllWidgets);

function initAllWidgets() {
  document.querySelectorAll('[data-tool-widget]').forEach((widget) => {
    if (!initialized.has(widget)) {
      initialized.add(widget);
      void initWidget(widget as HTMLElement);
    }
  });
}

async function initWidget(widget: HTMLElement) {
  const configScript = widget.querySelector<HTMLScriptElement>('[data-tool-config]');
  const form = widget.querySelector<HTMLFormElement>('form');
  const resultPanel = widget.querySelector<HTMLElement>('[data-result-panel]');
  const errorBox = widget.querySelector<HTMLElement>('[data-errors]');
  const copyButton = widget.querySelector<HTMLButtonElement>('[data-copy-result]');

  if (!configScript || !form || !resultPanel || !errorBox) return;

  const config = JSON.parse(configScript.textContent || '{}') as CalculatorConfig;
  const loader = calculatorModules[config.type];
  if (!loader) {
    renderErrors(errorBox, [`Unbekannter Rechner-Typ: ${config.type}`]);
    return;
  }

  const module = await loader();

  const calculateAndRender = () => {
    const { values, errors } = readValues(form, config.fields);

    if (errors.length > 0) {
      renderErrors(errorBox, errors);
      resultPanel.hidden = true;
      return;
    }

    renderErrors(errorBox, []);
    const output = module.calculate(values, config);
    renderResults(resultPanel, output, config);
    resultPanel.hidden = false;
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    calculateAndRender();
  });

  form.addEventListener('reset', () => {
    window.setTimeout(calculateAndRender, 0);
  });

  if (config.autoCalculate) {
    form.addEventListener('input', calculateAndRender);
    form.addEventListener('change', calculateAndRender);
  }

  copyButton?.addEventListener('click', async () => {
    const text = collectResultText(resultPanel);
    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
      const original = copyButton.textContent || config.copyLabel || 'Kopieren';
      copyButton.textContent = config.copiedLabel || 'Kopiert';
      window.setTimeout(() => {
        copyButton.textContent = original;
      }, 1400);
    } catch {
      renderErrors(errorBox, ['Das Ergebnis konnte nicht kopiert werden.']);
    }
  });

  calculateAndRender();
}

function readValues(form: HTMLFormElement, fields: CalculatorField[]) {
  const values: CalculatorValues = {};
  const errors: string[] = [];

  for (const field of fields) {
    const element = form.elements.namedItem(field.key) as HTMLInputElement | HTMLSelectElement | null;
    if (!element) continue;

    if (field.type === 'number') {
      const numberValue = parseLocaleNumber(element.value);
      if (field.required && !Number.isFinite(numberValue)) {
        errors.push(`Bitte geben Sie einen gültigen Wert für "${field.label}" ein.`);
        continue;
      }
      if (typeof field.min === 'number' && numberValue < field.min) {
        errors.push(`"${field.label}" muss mindestens ${field.min} sein.`);
        continue;
      }
      if (typeof field.max === 'number' && numberValue > field.max) {
        errors.push(`"${field.label}" darf höchstens ${field.max} sein.`);
        continue;
      }
      values[field.key] = numberValue;
    } else {
      values[field.key] = element.value;
    }
  }

  return { values, errors };
}

function parseLocaleNumber(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return Number.NaN;

  const normalized = trimmed
    .replace(/\s/g, '')
    .replace(/€/g, '')
    .replace(/%/g, '')
    .replace(/\./g, '')
    .replace(',', '.');

  return Number(normalized);
}

function renderErrors(errorBox: HTMLElement, errors: string[]) {
  errorBox.hidden = errors.length === 0;
  errorBox.innerHTML = errors.map((error) => `<p>${escapeHtml(error)}</p>`).join('');
}

function renderResults(panel: HTMLElement, output: Record<string, number | string>, config: CalculatorConfig) {
  for (const result of config.results) {
    const valueElement = panel.querySelector<HTMLElement>(`[data-result-value="${cssEscape(result.key)}"]`);
    if (!valueElement) continue;
    valueElement.textContent = formatResult(output[result.key], result, config);
  }
}

function formatResult(value: number | string | undefined, result: CalculatorResult, config: CalculatorConfig) {
  if (value === undefined || value === null) return '—';

  if (result.format === 'text') {
    return String(value);
  }

  const numericValue = Number(value);
  if (!Number.isFinite(numericValue)) return '—';

  const decimals = result.decimals ?? 2;

  if (result.format === 'currency') {
    return new Intl.NumberFormat(config.locale || 'de-DE', {
      style: 'currency',
      currency: config.currency || 'EUR',
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(numericValue);
  }

  if (result.format === 'percent') {
    return new Intl.NumberFormat(config.locale || 'de-DE', {
      style: 'percent',
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(numericValue);
  }

  const formatted = new Intl.NumberFormat(config.locale || 'de-DE', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(numericValue);

  return result.suffix ? `${formatted} ${result.suffix}` : formatted;
}

function collectResultText(panel: HTMLElement) {
  const rows = Array.from(panel.querySelectorAll<HTMLElement>('[data-result-row]'));
  return rows
    .map((row) => {
      const label = row.querySelector('dt')?.textContent?.trim();
      const value = row.querySelector('dd')?.textContent?.trim();
      return label && value ? `${label}: ${value}` : '';
    })
    .filter(Boolean)
    .join('\n');
}

function cssEscape(value: string) {
  if ('CSS' in window && typeof window.CSS.escape === 'function') {
    return window.CSS.escape(value);
  }

  return value.replace(/[^a-zA-Z0-9_-]/g, '\\$&');
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

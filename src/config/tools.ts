import type { ToolConfig } from '../types/config';

const common = {
  locale: 'de-DE',
  currency: 'EUR',
  submitLabel: 'Jetzt berechnen',
  resetLabel: 'Zurücksetzen',
  copyLabel: 'Ergebnis kopieren',
  copiedLabel: 'Kopiert',
  autoCalculate: true,
  privacyNote: 'Ihre Eingaben werden nur in Ihrem Browser verarbeitet und nicht gespeichert.',
};

export const tools: ToolConfig[] = [
  {
    slug: 'mehrwertsteuer-rechner',
    category: 'Finanzen',
    title: 'Mehrwertsteuer-Rechner Deutschland',
    shortTitle: 'Mehrwertsteuer',
    description: 'Berechnen Sie Brutto, Netto und Mehrwertsteuer mit 7 % oder 19 % nach deutschem Format.',
    hero: 'Mehrwertsteuer schnell und transparent berechnen.',
    intro: 'Geben Sie einen Betrag ein, wählen Sie den Mehrwertsteuersatz und sehen Sie sofort Netto, Steuerbetrag und Brutto.',
    updated: 'Mai 2026',
    calculator: {
      ...common,
      type: 'vat',
      fields: [
        {
          key: 'amount',
          label: 'Betrag',
          type: 'number',
          placeholder: '100,00',
          defaultValue: '100,00',
          suffix: '€',
          min: 0,
          required: true,
        },
        {
          key: 'mode',
          label: 'Berechnungsart',
          type: 'select',
          defaultValue: 'netToGross',
          options: [
            { label: 'Netto zu Brutto', value: 'netToGross' },
            { label: 'Brutto zu Netto', value: 'grossToNet' },
          ],
        },
        {
          key: 'rate',
          label: 'Mehrwertsteuersatz',
          type: 'select',
          defaultValue: 19,
          options: [
            { label: '19 %', value: 19 },
            { label: '7 %', value: 7 },
          ],
        },
      ],
      results: [
        { key: 'gross', label: 'Bruttobetrag', format: 'currency', decimals: 2, primary: true },
        { key: 'net', label: 'Nettobetrag', format: 'currency', decimals: 2 },
        { key: 'vat', label: 'Mehrwertsteuer', format: 'currency', decimals: 2 },
      ],
    },
    content: [
      {
        title: 'So funktioniert die Berechnung',
        paragraphs: [
          'Bei der Berechnung von Netto zu Brutto wird der Nettobetrag mit dem Steuersatz multipliziert und anschließend addiert.',
          'Bei der Berechnung von Brutto zu Netto wird der Bruttobetrag durch den Faktor 1 plus Steuersatz geteilt.',
        ],
      },
      {
        title: 'Beispiel',
        paragraphs: [
          'Aus 100,00 € netto werden bei 19 % Mehrwertsteuer 119,00 € brutto. Die enthaltene Mehrwertsteuer beträgt 19,00 €.',
        ],
      },
    ],
    faq: [
      {
        question: 'Speichert der Rechner meine Eingaben?',
        answer: 'Nein. Die Beispielimplementierung berechnet direkt im Browser und sendet keine Eingaben an einen Server.',
      },
      {
        question: 'Welche Mehrwertsteuersätze sind hinterlegt?',
        answer: 'Im Beispiel sind 19 % und 7 % hinterlegt. Sie können die Auswahl in src/config/tools.ts anpassen.',
      },
    ],
    relatedSlugs: ['prozentrechner', 'zinseszins-rechner'],
  },
  {
    slug: 'prozentrechner',
    category: 'Alltag',
    title: 'Prozentrechner',
    shortTitle: 'Prozentrechner',
    description: 'Berechnen Sie Prozentwert und Gesamtbetrag mit einem einfachen Prozentrechner.',
    hero: 'Prozente schnell berechnen.',
    intro: 'Geben Sie Grundwert und Prozentsatz ein. Der Rechner zeigt den Prozentwert und den addierten Gesamtbetrag.',
    updated: 'Mai 2026',
    calculator: {
      ...common,
      type: 'percentage',
      fields: [
        {
          key: 'base',
          label: 'Grundwert',
          type: 'number',
          placeholder: '200',
          defaultValue: '200',
          min: 0,
          required: true,
        },
        {
          key: 'percent',
          label: 'Prozentsatz',
          type: 'number',
          placeholder: '15',
          defaultValue: '15',
          suffix: '%',
          required: true,
        },
      ],
      results: [
        { key: 'value', label: 'Prozentwert', format: 'number', decimals: 2, primary: true },
        { key: 'total', label: 'Grundwert plus Prozentwert', format: 'number', decimals: 2 },
      ],
    },
    content: [
      {
        title: 'Formel',
        paragraphs: [
          'Der Prozentwert ergibt sich aus Grundwert mal Prozentsatz geteilt durch 100.',
          'Der Gesamtbetrag addiert den Prozentwert zum Grundwert. Für Rabatte können Sie einen negativen Prozentsatz verwenden.',
        ],
      },
    ],
    faq: [
      {
        question: 'Kann ich auch negative Prozente eingeben?',
        answer: 'Ja. Negative Prozente können für Rabatte oder Abschläge genutzt werden.',
      },
      {
        question: 'Warum nutzt das Eingabefeld ein Komma?',
        answer: 'Der Parser akzeptiert deutsches Zahlenformat wie 1.234,56 und wandelt es intern korrekt um.',
      },
    ],
    relatedSlugs: ['mehrwertsteuer-rechner', 'zinseszins-rechner'],
  },
  {
    slug: 'bmi-rechner',
    category: 'Gesundheit',
    title: 'BMI-Rechner',
    shortTitle: 'BMI',
    description: 'Berechnen Sie Ihren Body-Mass-Index aus Gewicht und Körpergröße.',
    hero: 'BMI mit deutscher Zahlendarstellung berechnen.',
    intro: 'Der BMI ist ein einfacher Richtwert. Er ersetzt keine medizinische Beratung.',
    updated: 'Mai 2026',
    calculator: {
      ...common,
      currency: undefined,
      type: 'bmi',
      fields: [
        {
          key: 'weight',
          label: 'Gewicht',
          type: 'number',
          placeholder: '75',
          defaultValue: '75',
          suffix: 'kg',
          min: 1,
          required: true,
        },
        {
          key: 'height',
          label: 'Körpergröße',
          type: 'number',
          placeholder: '180',
          defaultValue: '180',
          suffix: 'cm',
          min: 30,
          required: true,
        },
      ],
      results: [
        { key: 'bmi', label: 'BMI', format: 'number', decimals: 1, primary: true },
        { key: 'category', label: 'Einordnung', format: 'text' },
      ],
    },
    content: [
      {
        title: 'Hinweis',
        paragraphs: [
          'Der BMI ist nur ein grober Orientierungswert. Alter, Geschlecht, Muskelmasse und individuelle Gesundheit werden nicht berücksichtigt.',
        ],
      },
    ],
    faq: [
      {
        question: 'Ist der BMI eine Diagnose?',
        answer: 'Nein. Der BMI ist ein allgemeiner Richtwert und ersetzt keine ärztliche Beratung.',
      },
    ],
    relatedSlugs: ['prozentrechner'],
  },
  {
    slug: 'zinseszins-rechner',
    category: 'Finanzen',
    title: 'Zinseszins-Rechner',
    shortTitle: 'Zinseszins',
    description: 'Berechnen Sie Endkapital, Einzahlungen und Zinsertrag mit jährlicher Verzinsung.',
    hero: 'Zinseszins mit wenigen Eingaben simulieren.',
    intro: 'Der Rechner zeigt, wie sich Startkapital, monatliche Einzahlung, Zinssatz und Laufzeit auf das Endkapital auswirken.',
    updated: 'Mai 2026',
    calculator: {
      ...common,
      type: 'compoundInterest',
      fields: [
        {
          key: 'principal',
          label: 'Startkapital',
          type: 'number',
          placeholder: '5000',
          defaultValue: '5000',
          suffix: '€',
          min: 0,
          required: true,
        },
        {
          key: 'monthly',
          label: 'Monatliche Einzahlung',
          type: 'number',
          placeholder: '100',
          defaultValue: '100',
          suffix: '€',
          min: 0,
          required: true,
        },
        {
          key: 'annualRate',
          label: 'Jährlicher Zinssatz',
          type: 'number',
          placeholder: '5',
          defaultValue: '5',
          suffix: '%',
          required: true,
        },
        {
          key: 'years',
          label: 'Laufzeit',
          type: 'number',
          placeholder: '10',
          defaultValue: '10',
          suffix: 'Jahre',
          min: 0,
          required: true,
        },
      ],
      results: [
        { key: 'finalAmount', label: 'Endkapital', format: 'currency', decimals: 2, primary: true },
        { key: 'contributions', label: 'Einzahlungen gesamt', format: 'currency', decimals: 2 },
        { key: 'interest', label: 'Zinsertrag', format: 'currency', decimals: 2 },
      ],
    },
    content: [
      {
        title: 'Vereinfachte Modellrechnung',
        paragraphs: [
          'Die Beispielberechnung arbeitet mit monatlichen Einzahlungen und monatlicher Verzinsung auf Basis eines jährlichen Zinssatzes.',
          'Gebühren, Steuern, Inflation und Kursrisiken sind in diesem einfachen Template nicht berücksichtigt.',
        ],
      },
    ],
    faq: [
      {
        question: 'Ist das eine Anlageberatung?',
        answer: 'Nein. Der Rechner ist eine vereinfachte Rechenhilfe und keine Finanz- oder Anlageberatung.',
      },
    ],
    relatedSlugs: ['mehrwertsteuer-rechner', 'prozentrechner'],
  },
];

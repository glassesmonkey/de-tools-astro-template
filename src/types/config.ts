export type ThemeMode = 'light' | 'dark' | 'system';
export type CalculatorType = 'vat' | 'percentage' | 'bmi' | 'compoundInterest';
export type CalculatorFieldType = 'number' | 'select';
export type ResultFormat = 'number' | 'currency' | 'percent' | 'text';
export type AdPosition = 'afterTool' | 'inArticle' | 'sidebar' | 'homeInline';

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface FooterGroup {
  title: string;
  links: NavItem[];
}

export interface WebsiteConfig {
  site: {
    name: string;
    shortName: string;
    tagline: string;
    description: string;
    url: string;
    language: string;
    locale: string;
    region: string;
    buildDateLabel: string;
  };
  ui: {
    defaultTheme: ThemeMode;
    enableThemeSwitch: boolean;
    accentColor: string;
    maxWidth: string;
    showTrustBar: boolean;
  };
  metadata: {
    defaultTitle: string;
    titleTemplate: string;
    defaultDescription: string;
    ogImage: string;
    twitterHandle?: string;
  };
  legal: {
    ownerName: string;
    contactEmail: string;
    impressumUrl: string;
    privacyUrl: string;
    cookieUrl: string;
  };
  ads: {
    enabled: boolean;
    provider: 'adsense';
    adsenseClient: string;
    label: string;
    lazyLoad: boolean;
    reserveSpace: boolean;
    slots: Record<AdPosition, {
      enabled: boolean;
      slot: string;
      minHeight: number;
      format?: 'auto' | 'horizontal' | 'vertical' | 'rectangle';
    }>;
  };
  analytics: {
    cloudflareWebAnalyticsToken?: string;
    plausibleDomain?: string;
  };
  consent: {
    enabled: boolean;
    provider: 'none' | 'external-cmp';
    note: string;
  };
  features: {
    showRelatedTools: boolean;
    showUpdatedDate: boolean;
    showCalculationPrivacyNote: boolean;
    enableFeedbackApi: boolean;
  };
  navigation: {
    main: NavItem[];
    footerGroups: FooterGroup[];
  };
  i18n: {
    defaultLocale: string;
    locales: Record<string, {
      name: string;
      hreflang: string;
    }>;
  };
}

export interface CalculatorOption {
  label: string;
  value: string | number;
}

export interface CalculatorField {
  key: string;
  label: string;
  type: CalculatorFieldType;
  placeholder?: string;
  defaultValue?: string | number;
  suffix?: string;
  help?: string;
  min?: number;
  max?: number;
  step?: number;
  required?: boolean;
  options?: CalculatorOption[];
}

export interface CalculatorResult {
  key: string;
  label: string;
  format: ResultFormat;
  decimals?: number;
  suffix?: string;
  primary?: boolean;
}

export interface CalculatorConfig {
  type: CalculatorType;
  locale: string;
  currency?: string;
  submitLabel: string;
  resetLabel: string;
  copyLabel?: string;
  copiedLabel?: string;
  autoCalculate: boolean;
  privacyNote?: string;
  fields: CalculatorField[];
  results: CalculatorResult[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ContentSection {
  title: string;
  paragraphs: string[];
}

export interface ToolConfig {
  slug: string;
  enabled?: boolean;
  category: string;
  title: string;
  shortTitle: string;
  description: string;
  hero: string;
  intro: string;
  updated: string;
  calculator: CalculatorConfig;
  content: ContentSection[];
  faq: FaqItem[];
  relatedSlugs?: string[];
}

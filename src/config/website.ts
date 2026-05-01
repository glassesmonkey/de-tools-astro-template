import type { WebsiteConfig } from '../types/config';

export const websiteConfig: WebsiteConfig = {
  site: {
    name: 'RechnerWerk',
    shortName: 'RechnerWerk',
    tagline: 'Schnelle Rechner und einfache Tools für Deutschland',
    description: 'Kostenlose Online-Rechner mit klaren Erklärungen, Beispielen und deutschen Formaten.',
    url: import.meta.env.SITE_URL || 'https://example.com',
    language: 'de',
    locale: 'de-DE',
    region: 'DE',
    buildDateLabel: 'Mai 2026',
  },
  ui: {
    defaultTheme: 'light',
    enableThemeSwitch: false,
    accentColor: '#005ea8',
    maxWidth: '1120px',
    showTrustBar: true,
  },
  metadata: {
    defaultTitle: 'RechnerWerk - Online-Rechner für Deutschland',
    titleTemplate: '%s | RechnerWerk',
    defaultDescription: 'Kostenlose Online-Rechner und einfache Tools für Alltag, Arbeit und Finanzen in Deutschland.',
    ogImage: '/og-default.svg',
  },
  legal: {
    ownerName: 'TODO: Betreibername eintragen',
    contactEmail: 'kontakt@example.com',
    impressumUrl: '/impressum/',
    privacyUrl: '/datenschutz/',
    cookieUrl: '/cookie-einstellungen/',
  },
  ads: {
    enabled: false,
    provider: 'adsense',
    adsenseClient: 'ca-pub-XXXXXXXXXXXXXXXX',
    label: 'Anzeige',
    lazyLoad: true,
    reserveSpace: true,
    slots: {
      afterTool: {
        enabled: true,
        slot: '1111111111',
        minHeight: 280,
        format: 'auto',
      },
      inArticle: {
        enabled: true,
        slot: '2222222222',
        minHeight: 280,
        format: 'auto',
      },
      sidebar: {
        enabled: true,
        slot: '3333333333',
        minHeight: 280,
        format: 'rectangle',
      },
      homeInline: {
        enabled: false,
        slot: '4444444444',
        minHeight: 250,
        format: 'auto',
      },
    },
  },
  analytics: {
    cloudflareWebAnalyticsToken: '',
    plausibleDomain: '',
  },
  consent: {
    enabled: false,
    provider: 'none',
    note: 'Für Deutschland/EU bitte vor dem Laden von Tracking oder personalisierter Werbung eine passende CMP integrieren.',
  },
  features: {
    showRelatedTools: true,
    showUpdatedDate: true,
    showCalculationPrivacyNote: true,
    enableFeedbackApi: true,
  },
  navigation: {
    main: [
      { label: 'Rechner', href: '/' },
      { label: 'Datenschutz', href: '/datenschutz/' },
      { label: 'Impressum', href: '/impressum/' },
    ],
    footerGroups: [
      {
        title: 'Rechner',
        links: [
          { label: 'Mehrwertsteuer-Rechner', href: '/mehrwertsteuer-rechner/' },
          { label: 'Prozentrechner', href: '/prozentrechner/' },
          { label: 'BMI-Rechner', href: '/bmi-rechner/' },
          { label: 'Zinseszins-Rechner', href: '/zinseszins-rechner/' },
        ],
      },
      {
        title: 'Rechtliches',
        links: [
          { label: 'Impressum', href: '/impressum/' },
          { label: 'Datenschutzerklärung', href: '/datenschutz/' },
          { label: 'Cookie-Einstellungen', href: '/cookie-einstellungen/' },
        ],
      },
    ],
  },
  i18n: {
    defaultLocale: 'de',
    locales: {
      de: {
        name: 'Deutsch',
        hreflang: 'de-DE',
      },
    },
  },
};

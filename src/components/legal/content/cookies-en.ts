import type { LegalPageContent } from '../types';

export const cookiesEn: LegalPageContent = {
  eyebrow: 'Legal',
  title: 'Cookies Policy',
  updatedAt: 'Last updated: 19 May 2026',
  intro:
    "This policy explains which cookies are placed on your device when you use the Foodly website, and how to exercise your choice in accordance with Portuguese Law no. 41/2004 (transposing the ePrivacy Directive) and the GDPR.",
  tocLabel: 'Contents',
  alsoSeeLabel: 'See also',
  disclaimer:
    'This legal document is a v1 draft provided for informational purposes and must be reviewed by a lawyer before official publication.',
  sections: [
    {
      id: 'definition',
      title: 'What is a cookie?',
      blocks: [
        {
          type: 'paragraph',
          text: 'A cookie is a small text file placed on your browser by a website. It allows the site to remember information about you (preferences, session state, language choice) on your next visit.',
        },
        {
          type: 'paragraph',
          text: 'Some cookies are strictly necessary for the proper functioning of the site and do not require your consent. Others are used to measure audience or to offer optional features; the latter are only placed after your explicit consent.',
        },
      ],
    },
    {
      id: 'cookie-list',
      title: 'Cookies used by Foodly',
      blocks: [
        {
          type: 'paragraph',
          text: 'The list below summarises all the cookies Foodly may place.',
        },
        {
          type: 'table',
          headers: ['Name', 'Purpose', 'Duration', 'Category'],
          rows: [
            [
              'next-intl-locale',
              'Remembers your language preference (FR, EN, PT)',
              '12 months',
              'Necessary',
            ],
            [
              'foodly-consent',
              'Remembers your choice regarding the cookie banner',
              '6 months',
              'Necessary',
            ],
            [
              'plausible_ignore',
              'Excludes your browsing from aggregate analytics (opt-out)',
              'Persistent',
              'Analytics',
            ],
            [
              'ph_*',
              'Product analytics via PostHog (anonymised)',
              '12 months',
              'Analytics',
            ],
          ],
        },
      ],
    },
    {
      id: 'management',
      title: 'How to manage my cookies?',
      blocks: [
        {
          type: 'paragraph',
          text: "At any time, you can change your choices by clicking the « Manage my preferences » link in the footer: this will reopen the consent banner and allow you to enable or disable each category.",
        },
        {
          type: 'paragraph',
          text: 'You can also configure your browser to refuse all or part of cookies. Most browsers allow global blocking, by site or by category. Note that a full refusal may limit some site features.',
        },
        {
          type: 'list',
          items: [
            'Chrome: Settings → Privacy and security → Cookies.',
            'Firefox: Settings → Privacy & security → Cookies and site data.',
            'Safari: Preferences → Privacy.',
            'Edge: Settings → Cookies and site permissions.',
          ],
        },
      ],
    },
    {
      id: 'third-party',
      title: 'Third-party cookies',
      blocks: [
        {
          type: 'paragraph',
          text: 'During the checkout process, our processor Stripe may place its own cookies on your device to secure the transaction and prevent fraud. These cookies are managed directly by Stripe, which is responsible for them.',
        },
        {
          type: 'paragraph',
          text: "For more information, see Stripe's privacy policy: stripe.com/privacy.",
        },
      ],
    },
    {
      id: 'compliance',
      title: 'Law 41/2004 and GDPR compliance',
      blocks: [
        {
          type: 'paragraph',
          text: 'Foodly strictly applies the requirements of Portuguese Law no. 41/2004 (transposing the ePrivacy Directive) and the GDPR:',
        },
        {
          type: 'list',
          items: [
            'No non-essential cookie is placed before your consent.',
            'Consent is freely given, informed, specific and unambiguous (unticked by default).',
            'Refusing is as easy as accepting (one click).',
            'You can change or withdraw your choice at any time.',
            'Consent is stored for a maximum of six (6) months.',
          ],
        },
        {
          type: 'paragraph',
          text: 'For any question regarding this policy, write to dpo@foodly.app.',
        },
      ],
    },
  ],
};

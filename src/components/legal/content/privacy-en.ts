import type { LegalPageContent } from '../types';

export const privacyEn: LegalPageContent = {
  eyebrow: 'Legal',
  title: 'Privacy Policy',
  updatedAt: 'Last updated: 19 May 2026',
  intro:
    "Foodly is committed to protecting your privacy. This policy explains what data we collect, why, how long we keep it, and how to exercise your rights — in accordance with the GDPR and Portuguese Law no. 58/2019.",
  tocLabel: 'Contents',
  alsoSeeLabel: 'See also',
  disclaimer:
    'This legal document is a v1 draft provided for informational purposes and must be reviewed by a lawyer before official publication.',
  sections: [
    {
      id: 'controller',
      title: 'Data controller',
      blocks: [
        {
          type: 'paragraph',
          text: 'The controller of the personal data collected via the Foodly website and application is:',
        },
        {
          type: 'list',
          items: [
            "Foodly Lda, a limited liability company under Portuguese law",
            "NIPC: 5XXXXXXXX",
            "Registered office: Rua da Boavista 123, 1200-066 Lisboa, Portugal",
            "Email: hello@foodly.app",
          ],
        },
        {
          type: 'paragraph',
          text: "Foodly has appointed a Data Protection Officer (DPO) reachable at dpo@foodly.app for any question relating to the protection of your personal data.",
        },
      ],
    },
    {
      id: 'data-collected',
      title: 'Data we collect',
      blocks: [
        {
          type: 'paragraph',
          text: 'Foodly only collects data strictly necessary to deliver the Service. No data is collected without your knowledge.',
        },
        {
          type: 'subheading',
          text: 'Data you provide directly',
        },
        {
          type: 'list',
          items: [
            "Identity: first name, last name, date of birth (if provided).",
            "Contact details: email address, phone number, delivery address.",
            "Dietary preferences: diets (omnivore, vegetarian, etc.), declared allergens.",
            "Payment data: handled exclusively by our processor Stripe; Foodly never stores your card number.",
          ],
        },
        {
          type: 'subheading',
          text: 'Data collected automatically',
        },
        {
          type: 'list',
          items: [
            "Technical data: IP address, browser type, language, time zone.",
            "Usage data: pages visited, session duration, actions taken (Plausible, PostHog if you have consented).",
            "Cookies: see our Cookies Policy.",
          ],
        },
      ],
    },
    {
      id: 'purposes',
      title: 'Purposes and legal bases',
      blocks: [
        {
          type: 'paragraph',
          text: 'Each data processing operation relies on an explicit purpose and a legal basis compliant with the GDPR (Article 6).',
        },
        {
          type: 'list',
          items: [
            "Performance of the contract (Art. 6.1.b): account management, order processing, delivery, invoicing, customer support.",
            "Legal obligation (Art. 6.1.c): retention of invoices (Art. 123 of the IVA Code), responses to requests from authorities.",
            "Legitimate interest (Art. 6.1.f): Site security, fraud prevention, Service improvement through aggregated analytics.",
            "Consent (Art. 6.1.a): sending marketing communications, non-essential analytics cookies, precise geolocation (where applicable). Consent may be withdrawn at any time.",
          ],
        },
      ],
    },
    {
      id: 'recipients',
      title: 'Recipients',
      blocks: [
        {
          type: 'paragraph',
          text: 'Your data is neither sold nor rented. It is shared only with the following recipients, strictly for the purposes of their assignments:',
        },
        {
          type: 'list',
          items: [
            "Stripe Payments Europe, Ltd. (Ireland) — payment processing and fraud prevention.",
            "Resend, Inc. (United States) — sending transactional emails (order confirmation, delivery notice, etc.).",
            "Logistics partner — delivery to your address, sharing only the necessary data (name, phone, address, slot).",
            "Plausible Analytics (Germany) and PostHog (United States) — anonymised audience measurement, only with consent.",
            "Vercel Inc. (United States) — site hosting, strictly technical access.",
          ],
        },
      ],
    },
    {
      id: 'transfers',
      title: 'Transfers outside the European Union',
      blocks: [
        {
          type: 'paragraph',
          text: 'Some of our processors (Resend, PostHog, Vercel) are based in the United States. Transfers to these processors are framed by:',
        },
        {
          type: 'list',
          items: [
            "The EU–US Data Privacy Framework, where the processor is certified.",
            "The Standard Contractual Clauses (SCCs) adopted by the European Commission.",
            "Additional technical measures: in-transit encryption (TLS), encryption at rest, pseudonymisation where possible.",
          ],
        },
        {
          type: 'paragraph',
          text: 'You can obtain a copy of these safeguards by writing to dpo@foodly.app.',
        },
      ],
    },
    {
      id: 'retention',
      title: 'Retention periods',
      blocks: [
        {
          type: 'list',
          items: [
            "Active account: throughout the duration of your subscription and three (3) years after your last interaction.",
            "Accounting data (invoices, payments): ten (10) years after the relevant financial year, in accordance with Portuguese law.",
            "Technical data (logs): twelve (12) months maximum.",
            "Marketing data (consent): three (3) years from the last contact or until consent is withdrawn.",
            "Cookie data: see the Cookies Policy.",
          ],
        },
        {
          type: 'paragraph',
          text: 'At the end of these periods, data is deleted or irreversibly anonymised.',
        },
      ],
    },
    {
      id: 'rights',
      title: 'Your rights',
      blocks: [
        {
          type: 'paragraph',
          text: 'Pursuant to Articles 15 to 22 of the GDPR, you have the following rights:',
        },
        {
          type: 'list',
          items: [
            "Right of access: obtain a copy of the data concerning you.",
            "Right to rectification: correct inaccurate or incomplete data.",
            "Right to erasure: request the deletion of your data, subject to legal retention obligations.",
            "Right to object: object to processing based on legitimate interest or for prospecting purposes.",
            "Right to data portability: receive your data in a structured, commonly used and machine-readable format.",
            "Right to restriction: request that processing be suspended in certain cases.",
            "Right to withdraw your consent at any time, without affecting the lawfulness of past processing.",
          ],
        },
        {
          type: 'paragraph',
          text: "To exercise these rights, write to dpo@foodly.app stating your request and attaching a copy of an ID document (in case of reasonable doubt about your identity). We will respond within one (1) month.",
        },
      ],
    },
    {
      id: 'cookies',
      title: 'Cookies',
      blocks: [
        {
          type: 'paragraph',
          text: 'The use of cookies on the Site is governed by our Cookies Policy, which sets out the list of cookies used, their purpose, their duration and the ways to exercise your choice.',
        },
      ],
    },
    {
      id: 'complaints',
      title: 'Complaints',
      blocks: [
        {
          type: 'paragraph',
          text: 'If you believe that the processing of your data does not comply with the regulations, you have the right to lodge a complaint with the competent supervisory authority:',
        },
        {
          type: 'list',
          items: [
            "Portugal: Comissão Nacional de Proteção de Dados (CNPD) — Av. D. Carlos I, 134, 1.º, 1200-651 Lisboa — www.cnpd.pt.",
            "France: Commission nationale de l'informatique et des libertés (CNIL) — 3 place de Fontenoy, 75007 Paris — www.cnil.fr.",
            "Other Member States: competent national supervisory authority.",
          ],
        },
        {
          type: 'paragraph',
          text: 'We invite you, however, to contact us first at dpo@foodly.app to attempt to resolve any difficulty amicably.',
        },
      ],
    },
  ],
};

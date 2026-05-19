import type { LegalPageContent } from '../types';

export const termsEn: LegalPageContent = {
  eyebrow: 'Legal',
  title: 'Terms and Conditions',
  updatedAt: 'Last updated: 19 May 2026',
  intro:
    "These Terms and Conditions govern the contractual relationship between Foodly Lda and any user who subscribes to a meal delivery plan in Lisboa, Almada or Caparica.",
  tocLabel: 'Contents',
  alsoSeeLabel: 'See also',
  disclaimer:
    'This legal document is a v1 draft provided for informational purposes and must be reviewed by a lawyer before official publication.',
  sections: [
    {
      id: 'object',
      title: 'Purpose',
      blocks: [
        {
          type: 'paragraph',
          text: "These Terms and Conditions (hereinafter the « Terms ») define the conditions under which Foodly Lda (hereinafter « Foodly ») markets a subscription service for prepared meals delivered to customers' homes in the Lisboa, Almada and Caparica areas.",
        },
        {
          type: 'paragraph',
          text: "Any subscription to Foodly constitutes full acceptance of these Terms. Foodly reserves the right to amend these Terms at any time; the applicable version is the one in force on the date of subscription, unless subsequent changes are notified to the customer at least thirty (30) days in advance.",
        },
      ],
    },
    {
      id: 'definitions',
      title: 'Definitions',
      blocks: [
        {
          type: 'list',
          items: [
            "« Customer »: any adult natural person who has subscribed to a Foodly subscription for non-professional purposes.",
            "« Subscription »: recurring plan (monthly or annual) giving access to a fixed number of meals delivered each Monday.",
            "« Service »: all the services provided by Foodly, including weekly meal selection, preparation and delivery.",
            "« Delivery area »: the municipalities of Lisboa, Almada and Caparica, within the geographical limits specified on the website.",
            "« Website »: the website and application available at foodly.app.",
          ],
        },
      ],
    },
    {
      id: 'acceptance',
      title: 'Acceptance of the Terms',
      blocks: [
        {
          type: 'paragraph',
          text: "Acceptance of these Terms is recorded through the explicit ticking of a checkbox during account creation and first subscription. This acceptance is unreserved and covers all the Terms in force on the date of subscription.",
        },
        {
          type: 'paragraph',
          text: "The Customer acknowledges having read the Terms before validating their order and declares that they have the legal capacity to contract.",
        },
      ],
    },
    {
      id: 'account-creation',
      title: 'Account creation',
      blocks: [
        {
          type: 'paragraph',
          text: "Access to the Service requires the creation of a personal account. The Customer undertakes to provide accurate, complete and up-to-date information, and to update it in the event of any change.",
        },
        {
          type: 'paragraph',
          text: "The Customer is solely responsible for the confidentiality of their password and for any activity carried out from their account. Any unauthorised use must be reported without delay to hello@foodly.app.",
        },
        {
          type: 'paragraph',
          text: "Foodly reserves the right to suspend or close any account in the event of a breach of these Terms, in particular in the case of fraudulent information or abusive behaviour.",
        },
      ],
    },
    {
      id: 'subscription',
      title: 'Subscribing to a plan',
      blocks: [
        {
          type: 'subheading',
          text: 'Available plans',
        },
        {
          type: 'paragraph',
          text: "Foodly offers two subscription plans: a monthly plan, billed each month in arrears, and an annual plan, billed in a single instalment upon subscription and offering a price discount.",
        },
        {
          type: 'subheading',
          text: 'Prices and billing',
        },
        {
          type: 'paragraph',
          text: "Prices are stated in euros, inclusive of all taxes (Portuguese VAT applicable). They are displayed on the Pricing page and may be revised at any time, on the understanding that any change applies only to future billing periods and is notified at least thirty (30) days before taking effect.",
        },
        {
          type: 'paragraph',
          text: "Payment is made by credit or debit card via our processor Stripe. No banking data is stored by Foodly. The Customer authorises Foodly to debit the subscription amount automatically at each due date.",
        },
        {
          type: 'subheading',
          text: 'Frequency',
        },
        {
          type: 'paragraph',
          text: "The monthly plan is billed every thirty (30) days from the date of subscription. The annual plan is billed every three hundred and sixty-five (365) days. Renewal is automatic unless terminated in accordance with section 8.",
        },
      ],
    },
    {
      id: 'delivery',
      title: 'Delivery terms',
      blocks: [
        {
          type: 'subheading',
          text: 'Delivery areas',
        },
        {
          type: 'paragraph',
          text: "Foodly delivers exclusively in the municipalities of Lisboa, Almada and Caparica. The precise list of postcodes covered is available on the Pricing page and during the subscription process.",
        },
        {
          type: 'subheading',
          text: 'Time slots',
        },
        {
          type: 'paragraph',
          text: "Deliveries take place every Monday, within a four-hour slot chosen by the Customer at subscription. The Customer can change this slot for future deliveries from their personal area, no later than the Thursday evening preceding the delivery.",
        },
        {
          type: 'subheading',
          text: 'Customer absence',
        },
        {
          type: 'paragraph',
          text: "If the Customer is absent at delivery, the courier first attempts hand-delivery, then, failing that, drops the order in a secure location designated by the Customer (mailroom, concierge, neighbour). Foodly cannot be held liable for deterioration or disappearance of the order after drop-off in accordance with the Customer's instructions.",
        },
        {
          type: 'paragraph',
          text: "No credit or refund may be claimed in case of absence not reported at least forty-eight (48) hours before the delivery slot.",
        },
      ],
    },
    {
      id: 'withdrawal',
      title: 'Right of withdrawal',
      blocks: [
        {
          type: 'paragraph',
          text: "In accordance with article 17(4) of Portuguese Decree-Law no. 24/96 of 19 July (and article L221-28 4° of the French Consumer Code for customers resident in France), the right of withdrawal does not apply to perishable foodstuffs delivered under a subscription.",
        },
        {
          type: 'paragraph',
          text: "However, the Customer has a fourteen (14) day right of withdrawal on the subscription itself, provided that no delivery has yet been made. The right of withdrawal is exercised by email to hello@foodly.app, quoting the subscription number.",
        },
      ],
    },
    {
      id: 'pause-termination',
      title: 'Pause and termination',
      blocks: [
        {
          type: 'subheading',
          text: 'Pause',
        },
        {
          type: 'paragraph',
          text: "The Customer may pause their subscription at any time from their personal area, for a minimum duration of one week and a maximum of eight (8) consecutive weeks. The pause takes effect from the next delivery not yet prepared, provided it is requested no later than the Thursday preceding it.",
        },
        {
          type: 'subheading',
          text: 'Termination by the customer',
        },
        {
          type: 'paragraph',
          text: "The Customer may terminate their subscription at any time from their personal area, without fees or justification. For the monthly plan, termination takes effect at the end of the current period. For the annual plan, the Customer is refunded pro rata for the unused weeks, less the annual price discount.",
        },
        {
          type: 'subheading',
          text: 'Termination by Foodly',
        },
        {
          type: 'paragraph',
          text: "Foodly may terminate the subscription as of right in the event of a serious breach by the Customer (non-payment, fraud, abusive behaviour towards couriers), after sending a formal notice that has remained without effect for fifteen (15) days.",
        },
      ],
    },
    {
      id: 'liability',
      title: 'Liability and limitations',
      blocks: [
        {
          type: 'paragraph',
          text: "Foodly undertakes to provide the Service with diligence and in compliance with applicable hygiene rules. Foodly is liable for the quality of the meals delivered up to the point of handover to the Customer.",
        },
        {
          type: 'paragraph',
          text: "Foodly's liability is capped at the amount of the sums actually received from the Customer for the subscription during the last twelve (12) months. Foodly cannot be held liable for indirect damages (loss of opportunity, commercial loss, etc.).",
        },
        {
          type: 'paragraph',
          text: "The Customer is responsible for communicating to Foodly any allergies and dietary restrictions when creating their account. Foodly cannot be held liable for an allergic reaction linked to an omission or inaccuracy in the information provided by the Customer.",
        },
      ],
    },
    {
      id: 'force-majeure',
      title: 'Force majeure',
      blocks: [
        {
          type: 'paragraph',
          text: "Neither party can be held liable for failure to perform its obligations arising from a force majeure event under Portuguese law, including: exceptional weather, transport strikes, public health crises, infrastructure failures, armed conflicts, decisions of public authorities.",
        },
        {
          type: 'paragraph',
          text: "In the event of force majeure leading to a lasting interruption of the Service, Foodly undertakes to inform Customers as soon as possible and to extend their subscription by the duration of the interruption or to refund pro rata the amounts paid for deliveries that have not taken place.",
        },
      ],
    },
    {
      id: 'personal-data',
      title: 'Personal data',
      blocks: [
        {
          type: 'paragraph',
          text: "The processing of the Customer's personal data is governed by our Privacy Policy, which sets out the purposes, legal bases, retention periods and rights of data subjects in accordance with Regulation (EU) 2016/679 (GDPR) and Portuguese Law no. 58/2019.",
        },
        {
          type: 'paragraph',
          text: "Any question concerning the processing of personal data may be addressed to our Data Protection Officer: dpo@foodly.app.",
        },
      ],
    },
    {
      id: 'governing-law',
      title: 'Governing law and jurisdiction',
      blocks: [
        {
          type: 'paragraph',
          text: "These Terms are governed by Portuguese law. Translated versions are provided for information only; in the event of any divergence of interpretation, the French version shall prevail.",
        },
        {
          type: 'paragraph',
          text: "Any dispute relating to the interpretation or performance of these Terms shall fall under the exclusive jurisdiction of the courts of the judicial district of Lisboa (Portugal), subject to any mandatory provisions applicable to consumers.",
        },
        {
          type: 'paragraph',
          text: "In accordance with article 18 of Portuguese Law no. 144/2015, the Customer is informed of the possibility of recourse to consumer mediation procedures with the Centro Nacional de Informação e Arbitragem de Conflitos de Consumo (CNIACC).",
        },
      ],
    },
  ],
};

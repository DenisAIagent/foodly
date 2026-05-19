import type { Metadata } from 'next';
import { StripePaymentForm } from '@/components/onboarding/StripePaymentForm';

export const metadata: Metadata = {
  title: 'Onboarding — Payment',
  robots: { index: false, follow: false },
};

export default function OnboardingPaymentPage() {
  return <StripePaymentForm />;
}

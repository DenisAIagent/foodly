import type { Metadata } from 'next';
import { AddressForm } from '@/components/onboarding/AddressForm';

export const metadata: Metadata = {
  title: 'Onboarding — Address',
  robots: { index: false, follow: false },
};

export default function OnboardingAddressPage() {
  return <AddressForm />;
}

import type { Metadata } from 'next';
import { WelcomeAnimation } from '@/components/onboarding/WelcomeAnimation';

export const metadata: Metadata = {
  title: 'Onboarding — Welcome',
  robots: { index: false, follow: false },
};

export default function OnboardingWelcomePage() {
  return <WelcomeAnimation />;
}

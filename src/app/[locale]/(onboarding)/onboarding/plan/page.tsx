import type { Metadata } from 'next';
import { PlanSelector } from '@/components/onboarding/PlanSelector';

export const metadata: Metadata = {
  title: 'Onboarding — Plan',
  robots: { index: false, follow: false },
};

export default function OnboardingPlanPage() {
  return <PlanSelector />;
}

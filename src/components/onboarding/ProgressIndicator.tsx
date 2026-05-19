'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { usePathname } from '@/i18n/routing';
import { cn } from '@/lib/utils';

type StepKey = 'plan' | 'address' | 'payment' | 'welcome';

interface StepDescriptor {
  key: StepKey;
  index: number;
  pathSuffix: string;
  labelKey: 'step_plan' | 'step_address' | 'step_payment' | 'step_welcome';
}

const STEPS: ReadonlyArray<StepDescriptor> = [
  { key: 'plan', index: 1, pathSuffix: '/onboarding/plan', labelKey: 'step_plan' },
  {
    key: 'address',
    index: 2,
    pathSuffix: '/onboarding/address',
    labelKey: 'step_address',
  },
  {
    key: 'payment',
    index: 3,
    pathSuffix: '/onboarding/payment',
    labelKey: 'step_payment',
  },
  {
    key: 'welcome',
    index: 4,
    pathSuffix: '/onboarding/welcome',
    labelKey: 'step_welcome',
  },
];

function detectActiveStep(pathname: string | null): number {
  if (!pathname) return 1;
  if (pathname.includes('/onboarding/welcome')) return 4;
  if (pathname.includes('/onboarding/payment')) return 3;
  if (pathname.includes('/onboarding/address')) return 2;
  return 1;
}

/**
 * 4-step progress indicator for the subscription onboarding tunnel.
 * - Active step: Sport Orange filled circle, bold label
 * - Completed step: Forest filled with check icon
 * - Pending step: mist outline circle
 * Connector line animates the fill between steps with framer-motion.
 */
export function ProgressIndicator() {
  const t = useTranslations('onboarding');
  const pathname = usePathname();
  const activeStep = detectActiveStep(pathname);
  // Fraction of the bar to fill: 0 at step 1, 1 at step 4.
  const progressFraction = Math.max(0, Math.min(1, (activeStep - 1) / (STEPS.length - 1)));

  return (
    <nav
      aria-label="Onboarding progression"
      className="mx-auto w-full max-w-2xl pb-2 pt-1"
    >
      <ol className="relative grid grid-cols-4 gap-2">
        {/* Background connector line */}
        <div
          aria-hidden="true"
          className="absolute left-[12.5%] right-[12.5%] top-4 h-px bg-[color:var(--color-forest)]/15"
        />
        {/* Filled connector line — animated */}
        <motion.div
          aria-hidden="true"
          className="absolute left-[12.5%] top-4 h-px origin-left bg-[color:var(--color-forest)]"
          initial={false}
          animate={{ scaleX: progressFraction }}
          style={{ width: '75%' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        />

        {STEPS.map((step) => {
          const isActive = step.index === activeStep;
          const isCompleted = step.index < activeStep;
          const isPending = step.index > activeStep;
          return (
            <li
              key={step.key}
              className="relative flex flex-col items-center gap-2"
              aria-current={isActive ? 'step' : undefined}
            >
              <motion.div
                initial={false}
                animate={{ scale: isActive ? 1.08 : 1 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  'relative flex h-8 w-8 items-center justify-center rounded-full border text-xs font-medium font-[family-name:var(--font-mono)] transition-colors',
                  isActive &&
                    'border-transparent bg-[color:var(--color-sport-orange)] text-white shadow-[var(--shadow-glow-orange)]',
                  isCompleted &&
                    'border-transparent bg-[color:var(--color-forest)] text-[color:var(--color-cream)]',
                  isPending &&
                    'border-[color:var(--color-forest)]/20 bg-[color:var(--color-cream)] text-[color:var(--color-stone)]',
                )}
              >
                {isCompleted ? (
                  <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                ) : (
                  <span>{step.index.toString().padStart(2, '0')}</span>
                )}
              </motion.div>
              <span
                className={cn(
                  'text-center font-[family-name:var(--font-mono)] text-[0.65rem] uppercase tracking-[0.16em] transition-colors',
                  isActive && 'font-semibold text-[color:var(--color-forest-deep)]',
                  isCompleted && 'text-[color:var(--color-forest)]',
                  isPending && 'text-[color:var(--color-stone)]',
                )}
              >
                {t(step.labelKey)}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Step {
  id: string;
  label: string;
}

interface StepIndicatorProps {
  steps: Step[];
  current: number; // 1-indexed
}

/**
 * Linear three-step indicator. Editorial mono numerals + a thin progress
 * connector — avoids the generic "rounded circle dashboard" template look.
 */
export function StepIndicator({ steps, current }: StepIndicatorProps) {
  return (
    <ol
      aria-label="Onboarding steps"
      className="grid grid-cols-3 gap-2 text-left sm:gap-4"
    >
      {steps.map((step, idx) => {
        const stepNumber = idx + 1;
        const isComplete = stepNumber < current;
        const isCurrent = stepNumber === current;
        return (
          <li
            key={step.id}
            aria-current={isCurrent ? 'step' : undefined}
            className="flex items-center gap-2"
          >
            <span
              className={cn(
                'flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[0.7rem] tracking-tight transition-colors',
                isComplete &&
                  'bg-[color:var(--color-forest)] text-[color:var(--color-cream)]',
                isCurrent &&
                  'bg-[color:var(--color-sport-orange)] text-white shadow-[var(--shadow-glow-orange)]',
                !isComplete &&
                  !isCurrent &&
                  'border border-[color:var(--color-mist)] bg-[color:var(--color-paper)] text-[color:var(--color-stone)]',
              )}
            >
              {isComplete ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                stepNumber
              )}
            </span>
            <span
              className={cn(
                'truncate font-mono text-[0.65rem] uppercase tracking-[0.14em]',
                isCurrent
                  ? 'text-[color:var(--color-forest-deep)]'
                  : 'text-[color:var(--color-stone)]',
              )}
            >
              {step.label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

import { Check } from 'lucide-react';

import { cn } from '@/lib/utils';
import type { OrderDict, OrderStatusStep } from './dictionary';
import { STEP_ORDER, stepIndex } from './dictionary';

interface OrderStatusTimelineProps {
  readonly current: OrderStatusStep;
  readonly dict: OrderDict;
}

type NodeState = 'done' | 'current' | 'ahead';

function nodeState(step: OrderStatusStep, current: OrderStatusStep): NodeState {
  const stepIdx = stepIndex(step);
  const currentIdx = stepIndex(current);
  if (stepIdx < currentIdx) return 'done';
  if (stepIdx === currentIdx) return 'current';
  return 'ahead';
}

/**
 * Five-step horizontal timeline with vertical collapse below `md`.
 *
 * Server component — pure presentation. State is derived from `current` and
 * `STEP_ORDER`; the page passes the query-derived current step.
 */
export function OrderStatusTimeline({ current, dict }: OrderStatusTimelineProps) {
  const currentIdx = stepIndex(current);
  const totalSegments = STEP_ORDER.length - 1;
  const progress = totalSegments === 0 ? 0 : Math.max(0, currentIdx) / totalSegments;

  return (
    <section
      aria-label={dict.timelineSrLabel}
      className={cn(
        'relative overflow-hidden rounded-[var(--radius-lg)]',
        'border border-[color:var(--color-forest)]/8 bg-[color:var(--color-paper)]',
        'shadow-[var(--shadow-soft)]',
      )}
    >
      <header
        className={cn(
          'flex items-center justify-between gap-3 border-b border-[color:var(--color-forest)]/[0.06]',
          'px-6 py-5',
        )}
      >
        <div className="flex flex-col gap-1">
          <span className="eyebrow">{dict.timelineHeading}</span>
          <p className="text-[0.9375rem] text-[color:var(--color-ash)]">
            {dict.steps[currentIdx]?.label ?? ''}
          </p>
        </div>
        <span
          className={cn(
            'inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] px-3 py-1.5',
            'border border-[color:var(--color-sport-orange)]/30',
            'bg-[color:var(--color-sport-orange)]/10',
            'font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-[color:var(--color-sport-orange-hot)]',
          )}
        >
          <span className="relative inline-flex h-1.5 w-1.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-[color:var(--color-sport-orange)] opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[color:var(--color-sport-orange)]" />
          </span>
          {dict.statusBadgeCurrent}
        </span>
      </header>

      {/* Horizontal — md and up */}
      <div className="hidden md:block">
        <ol
          role="list"
          className="relative grid grid-cols-5 gap-2 px-6 py-10"
        >
          {/* Connector track */}
          <div
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute left-[calc(10%+12px)] right-[calc(10%+12px)] top-[calc(2.5rem+18px)]',
              'h-[3px] rounded-full bg-[color:var(--color-mist)]',
            )}
          />
          {/* Connector filled */}
          <div
            aria-hidden="true"
            style={{ width: `calc((100% - 20% - 24px) * ${progress})` }}
            className={cn(
              'pointer-events-none absolute left-[calc(10%+12px)] top-[calc(2.5rem+18px)]',
              'h-[3px] rounded-full',
              'bg-gradient-to-r from-[color:var(--color-forest)] to-[color:var(--color-sport-orange)]',
              'transition-[width] duration-[var(--duration-slow)] ease-[var(--ease-out-expo)]',
            )}
          />
          {dict.steps.map((step) => (
            <li key={step.key} className="flex flex-col items-center text-center">
              <TimelineNode state={nodeState(step.key, current)} />
              <p
                className={cn(
                  'mt-4 max-w-[14ch] text-[0.9375rem] font-medium leading-tight',
                  nodeState(step.key, current) === 'ahead'
                    ? 'text-[color:var(--color-stone)]'
                    : 'text-[color:var(--color-forest-deep)]',
                )}
              >
                {step.label}
              </p>
              <p
                className={cn(
                  'mt-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.14em]',
                  'text-[color:var(--color-stone)]',
                )}
              >
                {step.timestamp}
              </p>
              <StatusPill state={nodeState(step.key, current)} dict={dict} />
            </li>
          ))}
        </ol>
      </div>

      {/* Vertical — small screens */}
      <ol role="list" className="relative flex flex-col gap-6 px-6 py-8 md:hidden">
        {dict.steps.map((step, idx) => {
          const state = nodeState(step.key, current);
          const isLast = idx === dict.steps.length - 1;
          return (
            <li key={step.key} className="relative flex gap-4">
              {!isLast ? (
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute left-[17px] top-9 bottom-[-1.5rem] w-[3px] rounded-full',
                    state === 'done'
                      ? 'bg-[color:var(--color-forest)]'
                      : state === 'current'
                        ? 'bg-gradient-to-b from-[color:var(--color-sport-orange)] to-[color:var(--color-mist)]'
                        : 'bg-[color:var(--color-mist)]',
                  )}
                />
              ) : null}
              <TimelineNode state={state} compact />
              <div className="flex flex-1 flex-col gap-1 pt-1">
                <div className="flex items-baseline justify-between gap-3">
                  <p
                    className={cn(
                      'text-[1rem] font-medium leading-tight',
                      state === 'ahead'
                        ? 'text-[color:var(--color-stone)]'
                        : 'text-[color:var(--color-forest-deep)]',
                    )}
                  >
                    {step.label}
                  </p>
                  <span className="shrink-0 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-[color:var(--color-stone)]">
                    {step.timestamp}
                  </span>
                </div>
                <StatusPill state={state} dict={dict} />
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function TimelineNode({
  state,
  compact = false,
}: {
  state: NodeState;
  compact?: boolean;
}) {
  const size = compact ? 'h-9 w-9' : 'h-9 w-9';
  return (
    <span
      aria-hidden="true"
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center rounded-full',
        'border-[3px]',
        size,
        state === 'done' &&
          'border-[color:var(--color-forest)] bg-[color:var(--color-forest)] text-[color:var(--color-cream)] shadow-[var(--shadow-soft)]',
        state === 'current' &&
          'border-[color:var(--color-sport-orange)] bg-[color:var(--color-paper)] text-[color:var(--color-sport-orange-hot)] shadow-[var(--shadow-glow-orange)]',
        state === 'ahead' &&
          'border-[color:var(--color-mist)] bg-[color:var(--color-paper)] text-[color:var(--color-stone)]',
      )}
    >
      {state === 'done' ? (
        <Check className="h-4 w-4" strokeWidth={3} />
      ) : state === 'current' ? (
        <>
          <span className="absolute inset-[-6px] animate-ping rounded-full bg-[color:var(--color-sport-orange)]/25" />
          <span className="relative h-2 w-2 rounded-full bg-[color:var(--color-sport-orange)]" />
        </>
      ) : (
        <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--color-fog)]" />
      )}
    </span>
  );
}

function StatusPill({ state, dict }: { state: NodeState; dict: OrderDict }) {
  const label =
    state === 'done'
      ? dict.statusBadgeDone
      : state === 'current'
        ? dict.statusBadgeCurrent
        : dict.statusBadgeAhead;
  return (
    <span
      className={cn(
        'mt-2 inline-flex items-center gap-1 rounded-[var(--radius-pill)] px-2.5 py-0.5',
        'font-mono text-[0.625rem] uppercase tracking-[0.14em]',
        state === 'done' &&
          'bg-[color:var(--color-sage)]/25 text-[color:var(--color-forest-deep)] border border-[color:var(--color-sage)]/40',
        state === 'current' &&
          'bg-[color:var(--color-sport-orange)]/10 text-[color:var(--color-sport-orange-hot)] border border-[color:var(--color-sport-orange)]/25',
        state === 'ahead' &&
          'bg-[color:var(--color-mist)]/60 text-[color:var(--color-stone)] border border-[color:var(--color-fog)]/60',
      )}
    >
      {label}
    </span>
  );
}

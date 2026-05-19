import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { OrderDict, OrderStatusStep } from './dictionary';
import { STEP_ORDER, stepIndex } from './dictionary';

interface OrderTrackerCardProps {
  readonly dict: OrderDict;
  readonly current: OrderStatusStep;
}

/**
 * v1 static tracker — a stylised route SVG with four stops.
 * The "courier" puck position is derived from the timeline step.
 */
export function OrderTrackerCard({ dict, current }: OrderTrackerCardProps) {
  const totalSteps = STEP_ORDER.length - 1;
  const ratio =
    totalSteps === 0 ? 0 : Math.min(1, Math.max(0, stepIndex(current) / totalSteps));

  // Route path runs from (40, 110) to (560, 110) with two gentle waves.
  // The puck slides along an interpolated x.
  const puckX = 40 + ratio * 520;
  const puckY = 110 - Math.sin(ratio * Math.PI) * 18;

  return (
    <Card aria-labelledby="order-tracker-heading" className="overflow-hidden">
      <CardHeader className="pb-4">
        <span className="eyebrow">{dict.trackerTitle}</span>
        <CardTitle id="order-tracker-heading">{dict.trackerTitle}</CardTitle>
        <p className="text-[0.9375rem] text-[color:var(--color-ash)]">{dict.trackerHint}</p>
      </CardHeader>
      <CardContent className="pt-0">
        <div
          className={cn(
            'relative w-full overflow-hidden rounded-[var(--radius-md)]',
            'border border-[color:var(--color-forest)]/10',
            'bg-gradient-to-br from-[color:var(--color-cream)] via-[color:var(--color-paper)] to-[color:var(--color-sage)]/10',
          )}
        >
          <svg
            viewBox="0 0 600 200"
            role="img"
            aria-label={dict.trackerHint}
            className="block h-auto w-full"
          >
            {/* Soft grid */}
            <defs>
              <pattern id="trackerGrid" width="32" height="32" patternUnits="userSpaceOnUse">
                <path
                  d="M 32 0 L 0 0 0 32"
                  fill="none"
                  stroke="color-mix(in oklab, var(--color-forest) 8%, transparent)"
                  strokeWidth="1"
                />
              </pattern>
              <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--color-forest)" />
                <stop offset="100%" stopColor="var(--color-sport-orange)" />
              </linearGradient>
            </defs>
            <rect width="600" height="200" fill="url(#trackerGrid)" />

            {/* Background route — dashed faint */}
            <path
              d="M 40 110 C 160 60, 280 160, 400 100 S 540 130, 560 110"
              fill="none"
              stroke="color-mix(in oklab, var(--color-stone) 60%, transparent)"
              strokeWidth="2"
              strokeDasharray="4 6"
            />
            {/* Active route */}
            <path
              d="M 40 110 C 160 60, 280 160, 400 100 S 540 130, 560 110"
              fill="none"
              stroke="url(#routeGradient)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="600"
              strokeDashoffset={`${600 - 600 * ratio}`}
              style={{ transition: 'stroke-dashoffset var(--duration-slow) var(--ease-out-expo)' }}
            />

            {/* Stops */}
            {[
              { x: 40, y: 110 },
              { x: 200, y: 88 },
              { x: 380, y: 122 },
              { x: 560, y: 110 },
            ].map((stop, idx) => (
              <g key={idx}>
                <circle
                  cx={stop.x}
                  cy={stop.y}
                  r="8"
                  fill="var(--color-paper)"
                  stroke={
                    ratio * 3 >= idx
                      ? 'var(--color-forest)'
                      : 'color-mix(in oklab, var(--color-stone) 50%, transparent)'
                  }
                  strokeWidth="2.5"
                />
                <text
                  x={stop.x}
                  y={stop.y - 18}
                  textAnchor="middle"
                  fontSize="11"
                  fontFamily="var(--font-mono)"
                  fill="var(--color-stone)"
                  letterSpacing="1.4"
                  style={{ textTransform: 'uppercase' }}
                >
                  {dict.trackerStops[idx] ?? ''}
                </text>
              </g>
            ))}

            {/* Courier puck */}
            <g>
              <circle
                cx={puckX}
                cy={puckY}
                r="16"
                fill="var(--color-sport-orange)"
                fillOpacity="0.22"
              />
              <circle
                cx={puckX}
                cy={puckY}
                r="9"
                fill="var(--color-sport-orange)"
                stroke="var(--color-paper)"
                strokeWidth="2.5"
              />
            </g>
          </svg>
          <p
            className={cn(
              'pointer-events-none absolute bottom-3 right-3',
              'rounded-[var(--radius-pill)] border border-[color:var(--color-forest)]/10',
              'bg-[color:var(--color-paper)]/90 px-3 py-1 backdrop-blur-sm',
              'font-mono text-[0.625rem] uppercase tracking-[0.14em] text-[color:var(--color-stone)]',
            )}
          >
            {dict.trackerV1Note}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

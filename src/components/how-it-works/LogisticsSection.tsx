import { CheckCircle2, MapPin } from 'lucide-react';

import type { Dict } from './dict';
import { RevealOnView } from './RevealOnView';

interface LogisticsSectionProps {
  dict: Dict['logistics'];
}

/**
 * Logistics — delivery zones, slots, absence handling.
 *
 * The "map" is a stylised SVG composition (river silhouette + zone pucks)
 * rather than a real interactive map: avoids shipping a heavy mapping
 * dependency on a marketing page, while still communicating where we cover.
 */
export function LogisticsSection({ dict }: LogisticsSectionProps) {
  return (
    <section
      aria-labelledby="logistics-heading"
      className="section-y bg-[color:var(--color-cream)]"
    >
      <div className="container-edge mx-auto max-w-[1280px]">
        <RevealOnView className="max-w-[52ch]">
          <p className="eyebrow text-[color:var(--color-sport-orange)]">
            {dict.eyebrow}
          </p>
          <h2
            id="logistics-heading"
            className="mt-5 text-balance text-[length:var(--text-h1)] leading-[1.05] font-semibold text-[color:var(--color-forest-deep)]"
          >
            {dict.title}
          </h2>
          <p className="mt-5 text-[length:var(--text-base)] leading-relaxed text-[color:var(--color-ash)]">
            {dict.lede}
          </p>
        </RevealOnView>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-start lg:gap-14">
          <RevealOnView>
            <ZoneMap label={dict.mapLabel} zones={dict.zones} />
          </RevealOnView>

          <RevealOnView delay={0.1}>
            <div className="flex flex-col gap-8">
              <div>
                <h3 className="text-[length:var(--text-h3)] leading-tight font-semibold text-[color:var(--color-forest-deep)]">
                  {dict.zonesTitle}
                </h3>
                <ol
                  role="list"
                  className="mt-5 flex flex-col gap-3"
                >
                  {dict.zones.map((zone) => (
                    <li
                      key={zone.code}
                      className="flex items-start gap-4 rounded-[var(--radius-md)] border border-[color:var(--color-forest)]/10 bg-[color:var(--color-paper)] p-4 transition-colors duration-200 hover:border-[color:var(--color-forest)]/30 sm:p-5"
                    >
                      <span
                        className="inline-flex size-9 shrink-0 items-center justify-center rounded-[var(--radius-pill)] bg-[color:var(--color-forest)] font-[var(--font-mono)] text-[0.875rem] font-semibold text-[color:var(--color-cream)]"
                        aria-hidden="true"
                      >
                        {zone.code}
                      </span>
                      <div className="flex flex-col gap-1">
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <span className="text-[1rem] font-semibold text-[color:var(--color-forest-deep)]">
                            {zone.name}
                          </span>
                          <span className="font-[var(--font-mono)] text-[0.75rem] tracking-[0.12em] text-[color:var(--color-sport-orange)]">
                            {zone.slot}
                          </span>
                        </div>
                        <p className="text-[0.875rem] leading-snug text-[color:var(--color-ash)]">
                          {zone.neighborhoods}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-[var(--radius-lg)] bg-[color:var(--color-forest)] p-7 text-[color:var(--color-cream)] sm:p-8">
                <h3 className="text-[length:var(--text-h3)] leading-tight font-semibold text-[color:var(--color-cream)]">
                  {dict.absenceTitle}
                </h3>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-[color:var(--color-cream)]/80">
                  {dict.absenceBody}
                </p>
                <ul role="list" className="mt-6 flex flex-col gap-3">
                  {dict.absenceOptions.map((opt) => (
                    <li
                      key={opt}
                      className="flex items-start gap-3 text-[0.9375rem] leading-snug text-[color:var(--color-cream)]/90"
                    >
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0 text-[color:var(--color-sport-orange)]"
                        aria-hidden="true"
                      />
                      <span>{opt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </RevealOnView>
        </div>
      </div>
    </section>
  );
}

interface ZoneMapProps {
  label: string;
  zones: Dict['logistics']['zones'];
}

/**
 * Stylised SVG depicting the Tagus estuary with three zone pins.
 * Decorative — not an accurate map. Keeps the page weight low.
 */
function ZoneMap({ label, zones }: ZoneMapProps) {
  return (
    <figure className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[color:var(--color-forest)]/10 bg-[color:var(--color-forest-deep)] p-5 sm:p-7">
      <div className="absolute inset-0 -z-0 opacity-25">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(250,247,241,0.18) 1px, transparent 0)',
            backgroundSize: '14px 14px',
          }}
        />
      </div>

      <svg
        viewBox="0 0 400 280"
        role="img"
        aria-label={label}
        className="relative z-10 h-auto w-full"
      >
        <title>{label}</title>
        {/* River silhouette (Tagus) */}
        <path
          d="M -20 150 C 60 130, 120 170, 200 158 S 340 130, 420 150 L 420 200 C 340 195, 260 215, 200 205 S 60 195, -20 200 Z"
          fill="rgba(155, 181, 163, 0.18)"
        />
        <path
          d="M -20 150 C 60 130, 120 170, 200 158 S 340 130, 420 150"
          stroke="rgba(155, 181, 163, 0.45)"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M -20 200 C 60 195, 260 215, 200 205 S 60 195, -20 200"
          stroke="rgba(155, 181, 163, 0.3)"
          strokeWidth="1"
          fill="none"
        />

        {/* North landmass (Lisboa) */}
        <path
          d="M 0 0 L 400 0 L 400 130 C 320 145, 260 115, 200 130 C 130 145, 70 120, 0 138 Z"
          fill="rgba(27, 58, 47, 0.55)"
        />
        {/* South landmass (Almada / Caparica) */}
        <path
          d="M 0 280 L 400 280 L 400 215 C 320 220, 260 240, 200 225 C 130 215, 70 235, 0 220 Z"
          fill="rgba(27, 58, 47, 0.55)"
        />

        {/* Zone pins */}
        <ZonePin x={180} y={75} code="A" />
        <ZonePin x={170} y={245} code="B" />
        <ZonePin x={60} y={245} code="C" />

        {/* Foodly kitchen marker */}
        <g>
          <circle cx={220} cy={100} r="14" fill="rgba(255, 107, 53, 0.18)" />
          <circle cx={220} cy={100} r="6" fill="var(--color-sport-orange)" />
          <text
            x={232}
            y={104}
            fill="rgba(250,247,241,0.9)"
            fontSize="10"
            fontFamily="var(--font-mono), monospace"
            letterSpacing="1.5"
          >
            FOODLY
          </text>
        </g>
      </svg>

      <figcaption className="relative z-10 mt-5 flex items-center gap-2 text-[0.75rem] text-[color:var(--color-cream)]/70">
        <MapPin
          className="size-3.5 text-[color:var(--color-sport-orange)]"
          aria-hidden="true"
        />
        <span className="font-[var(--font-mono)] tracking-[0.14em] uppercase">
          {label}
        </span>
      </figcaption>

      {/* Visually hidden but keyboard-accessible zone list for screen readers */}
      <ul className="sr-only">
        {zones.map((z) => (
          <li key={z.code}>
            {z.code} — {z.name}: {z.neighborhoods}. {z.slot}.
          </li>
        ))}
      </ul>
    </figure>
  );
}

interface ZonePinProps {
  x: number;
  y: number;
  code: string;
}

function ZonePin({ x, y, code }: ZonePinProps) {
  return (
    <g>
      <circle cx={x} cy={y} r="18" fill="rgba(255, 107, 53, 0.16)" />
      <circle cx={x} cy={y} r="11" fill="var(--color-cream)" />
      <text
        x={x}
        y={y + 4}
        textAnchor="middle"
        fill="var(--color-forest-deep)"
        fontSize="11"
        fontWeight="600"
        fontFamily="var(--font-display), system-ui, sans-serif"
      >
        {code}
      </text>
    </g>
  );
}

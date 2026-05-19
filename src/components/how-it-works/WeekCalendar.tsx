import type { Dict } from './dict';

interface WeekCalendarProps {
  dict: Dict['timeline'];
}

type Accent = Dict['timeline']['days'][number]['accent'];

const ACCENT_STYLES: Record<
  Accent,
  { cell: string; dot: string; label: string }
> = {
  select: {
    cell: 'bg-[color:var(--color-forest)] text-[color:var(--color-cream)] ring-[color:var(--color-forest-deep)]',
    dot: 'bg-[color:var(--color-sport-orange)]',
    label: 'text-[color:var(--color-cream)]',
  },
  cook: {
    cell: 'bg-[color:var(--color-sport-orange)] text-white ring-[color:var(--color-sport-orange-hot)]',
    dot: 'bg-white',
    label: 'text-white',
  },
  deliver: {
    cell: 'bg-[color:var(--color-cream)] text-[color:var(--color-forest-deep)] ring-[color:var(--color-forest)]/30',
    dot: 'bg-[color:var(--color-forest)]',
    label: 'text-[color:var(--color-forest-deep)]',
  },
  eat: {
    cell: 'bg-[color:var(--color-cream)] text-[color:var(--color-forest-deep)]/60 ring-[color:var(--color-forest)]/10',
    dot: 'bg-[color:var(--color-forest)]/40',
    label: 'text-[color:var(--color-forest-deep)]/60',
  },
  idle: {
    cell: 'bg-[color:var(--color-cream)] text-[color:var(--color-forest-deep)]/40 ring-[color:var(--color-forest)]/10',
    dot: 'bg-[color:var(--color-forest)]/20',
    label: 'text-[color:var(--color-forest-deep)]/50',
  },
};

const LEGEND_DOT: Record<Accent, string> = {
  select: 'bg-[color:var(--color-forest)]',
  cook: 'bg-[color:var(--color-sport-orange)]',
  deliver: 'bg-[color:var(--color-forest-deep)] ring-2 ring-[color:var(--color-sport-orange)]/40 ring-offset-2 ring-offset-[color:var(--color-cream)]',
  eat: 'bg-[color:var(--color-forest)]/30',
  idle: 'bg-[color:var(--color-forest)]/20',
};

export function WeekCalendar({ dict }: WeekCalendarProps) {
  return (
    <aside
      aria-label={dict.calendarTitle}
      className="rounded-[var(--radius-lg)] border border-[color:var(--color-forest)]/10 bg-[color:var(--color-paper)] p-6 shadow-[var(--shadow-soft)] sm:p-8"
    >
      <header className="flex flex-col gap-2">
        <h3 className="text-[length:var(--text-h3)] leading-tight font-semibold text-[color:var(--color-forest-deep)]">
          {dict.calendarTitle}
        </h3>
        <p className="text-[0.875rem] leading-relaxed text-[color:var(--color-ash)]">
          {dict.calendarHint}
        </p>
      </header>

      <ol
        role="list"
        className="mt-6 grid grid-cols-7 gap-2"
      >
        {dict.days.map((day, idx) => {
          const styles = ACCENT_STYLES[day.accent];
          return (
            <li key={`${day.label}-${idx}`} className="flex flex-col items-center gap-2">
              <div
                className={`flex aspect-square w-full flex-col items-center justify-center rounded-[var(--radius-md)] ring-1 ${styles.cell}`}
              >
                <span
                  className={`size-1.5 rounded-full ${styles.dot}`}
                  aria-hidden="true"
                />
                <span
                  className={`mt-1 font-[var(--font-display)] text-[1rem] font-semibold ${styles.label}`}
                >
                  {day.short}
                </span>
              </div>
              <span className="font-[var(--font-mono)] text-[0.65rem] tracking-[0.12em] text-[color:var(--color-stone)] uppercase">
                {day.label.slice(0, 3)}
              </span>
            </li>
          );
        })}
      </ol>

      <ul
        role="list"
        className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[color:var(--color-forest)]/10 pt-5"
      >
        {dict.legend.map((item) => (
          <li
            key={item.dot}
            className="flex items-center gap-2 text-[0.8125rem] text-[color:var(--color-ash)]"
          >
            <span
              className={`size-2.5 rounded-full ${LEGEND_DOT[item.dot as Accent]}`}
              aria-hidden="true"
            />
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

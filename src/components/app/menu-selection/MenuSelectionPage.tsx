'use client';

import { useMemo, useState } from 'react';
import { useRouter, Link } from '@/i18n/routing';
import { toast } from '@/components/ui/toast';

import type { Dish } from '@/data/sample-dishes';
import type { Locale } from '@/i18n/routing';
import { MAX_SELECTION, useMenuSelection } from '@/lib/menu-state';
import { Skeleton } from '@/components/ui/skeleton';
import { CookingPot } from 'lucide-react';

import { BasketSidebar } from './BasketSidebar';
import { ConfirmDialog } from './ConfirmDialog';
import { ConsumingMode } from './ConsumingMode';
import { DebugSwitch } from './DebugSwitch';
import { DishCard } from './DishCard';
import { DishDetailDialog } from './DishDetailDialog';
import { FilterBar } from './FilterBar';
import { LockedMode } from './LockedMode';
import { MobileBasket } from './MobileBasket';
import { PreviewMode } from './PreviewMode';
import { filterDishes, formatRange } from './menu-helpers';
import { pickMenuDict, type Tag } from './menu-i18n';
import { useDayMode } from './use-day-mode';

interface MenuSelectionPageProps {
  readonly locale: Locale;
  readonly dishes: readonly Dish[];
  readonly soldOutIds: readonly string[];
  readonly weekStart: Date;
  readonly weekEnd: Date;
  readonly delivery: Date;
  readonly thursdayDrop: Date;
}

export function MenuSelectionPage({
  locale,
  dishes,
  soldOutIds,
  weekStart,
  weekEnd,
  delivery,
  thursdayDrop,
}: MenuSelectionPageProps) {
  const dict = pickMenuDict(locale);
  const router = useRouter();
  const { mode, setMode, debug } = useDayMode();
  const selection = useMenuSelection();

  const [activeFilters, setActiveFilters] = useState<ReadonlySet<Tag>>(
    () => new Set<Tag>(['all']),
  );
  const [detailDishId, setDetailDishId] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const soldOutSet = useMemo(() => new Set<string>(soldOutIds), [soldOutIds]);

  const filteredDishes = useMemo(
    () => filterDishes(dishes, activeFilters),
    [dishes, activeFilters],
  );

  const selectedDishes = useMemo(() => {
    const idSet = new Set<string>(selection.selectedIds);
    return dishes.filter((dish) => idSet.has(dish.id));
  }, [dishes, selection.selectedIds]);

  const detailDish = useMemo(
    () => dishes.find((dish) => dish.id === detailDishId) ?? null,
    [dishes, detailDishId],
  );

  const handleToggleFilter = (tag: Tag): void => {
    setActiveFilters((current) => {
      const next = new Set<Tag>(current);
      if (tag === 'all') {
        return new Set<Tag>(['all']);
      }
      next.delete('all');
      if (next.has(tag)) {
        next.delete(tag);
      } else {
        next.add(tag);
      }
      if (next.size === 0) return new Set<Tag>(['all']);
      return next;
    });
  };

  const handleToggleDish = (id: string): void => {
    if (soldOutSet.has(id)) return;
    if (selection.has(id)) {
      selection.remove(id);
      return;
    }
    const added = selection.add(id);
    if (!added) {
      toast.error(dict.basket_helper_too_many.replace('{n}', '1'));
    }
  };

  const handleValidate = (): void => {
    setConfirmOpen(true);
  };

  const handleConfirm = (): void => {
    setConfirmOpen(false);
    toast.success(dict.confirmed_toast);
    router.push('/app/order');
  };

  // ── Conditional modes ───────────────────────────────────────────────────
  if (mode === 'preview') {
    return (
      <>
        <PreviewMode dict={dict} locale={locale} dishes={dishes} opensAt={thursdayDrop} />
        {debug ? <DebugSwitch current={mode} onSwitch={setMode} dict={dict} /> : null}
      </>
    );
  }

  if (mode === 'consuming') {
    return (
      <>
        <ConsumingMode dict={dict} />
        {debug ? <DebugSwitch current={mode} onSwitch={setMode} dict={dict} /> : null}
      </>
    );
  }

  if (mode === 'locked') {
    return (
      <>
        <LockedMode
          dict={dict}
          locale={locale}
          selectedDishes={selectedDishes}
          deliveryDate={delivery}
        />
        {debug ? <DebugSwitch current={mode} onSwitch={setMode} dict={dict} /> : null}
      </>
    );
  }

  // ── Default: open mode ──────────────────────────────────────────────────
  const counterLabel = dict.counter_x_of_y.replace('{n}', String(selection.count));
  const dateRange = formatRange(weekStart, weekEnd, locale);

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="min-w-0">
          {/* Header */}
          <header className="mb-6">
            <p className="eyebrow">{dict.week_preview_eyebrow}</p>
            <h1 className="mt-2 font-display text-3xl font-semibold leading-tight text-[color:var(--color-forest-deep)] sm:text-4xl">
              {dict.menu_title}
            </h1>
            <p className="mt-2 text-[color:var(--color-ash)]">{dateRange}</p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[color:var(--color-forest)]/12 bg-[color:var(--color-paper)] px-3.5 py-1.5 text-sm font-medium text-[color:var(--color-espresso)]">
                <span
                  className="inline-block h-2 w-2 rounded-full bg-[color:var(--color-sport-orange)]"
                  aria-hidden="true"
                />
                {counterLabel}
              </span>
              <span className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-[color:var(--color-stone)]">
                {dict.cutoff_label} · {dict.cutoff_thursday}
              </span>
            </div>
          </header>

          {/* Filters */}
          <div className="mb-6">
            <FilterBar
              active={activeFilters}
              onToggle={handleToggleFilter}
              dict={dict}
            />
          </div>

          {/* Grid */}
          {selection.hydrated ? (
            filteredDishes.length === 0 ? (
              <EmptyFilter dict={dict} />
            ) : (
              <ul
                className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3"
                aria-label={dict.menu_title}
              >
                {filteredDishes.map((dish) => (
                  <li key={dish.id}>
                    <DishCard
                      dish={dish}
                      locale={locale}
                      dict={dict}
                      selected={selection.has(dish.id)}
                      soldOut={soldOutSet.has(dish.id)}
                      disabled={selection.isFull}
                      onToggle={handleToggleDish}
                      onOpenDetail={(id) => setDetailDishId(id)}
                    />
                  </li>
                ))}
              </ul>
            )
          ) : (
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <li key={idx}>
                  <Skeleton className="aspect-[4/3] w-full" />
                  <Skeleton className="mt-3 h-4 w-3/4" />
                  <Skeleton className="mt-2 h-3 w-1/2" />
                </li>
              ))}
            </ul>
          )}

          {/* Mobile-only spacer to leave room for the sticky basket bar */}
          <div className="h-24 lg:hidden" aria-hidden="true" />
        </div>

        {/* Desktop sidebar */}
        <div className="hidden lg:block">
          <BasketSidebar
            dict={dict}
            locale={locale}
            selectedDishes={selectedDishes}
            remaining={selection.remaining}
            maxSelection={MAX_SELECTION}
            onRemove={selection.remove}
            onValidate={handleValidate}
          />
          {selection.count > 0 ? (
            <p className="mt-4 text-center text-[0.75rem] text-[color:var(--color-stone)]">
              <Link
                href="/app/order"
                className="underline decoration-[color:var(--color-forest)]/20 underline-offset-4 hover:decoration-[color:var(--color-sport-orange)]"
              >
                {dict.locked_cta}
              </Link>
            </p>
          ) : null}
        </div>
      </div>

      {/* Mobile basket bar */}
      <MobileBasket
        dict={dict}
        locale={locale}
        selectedDishes={selectedDishes}
        maxSelection={MAX_SELECTION}
        remaining={selection.remaining}
        onRemove={selection.remove}
        onValidate={handleValidate}
      />

      {/* Detail modal */}
      <DishDetailDialog
        dish={detailDish}
        open={detailDish !== null}
        onOpenChange={(o) => {
          if (!o) setDetailDishId(null);
        }}
        locale={locale}
        dict={dict}
        selected={detailDish ? selection.has(detailDish.id) : false}
        disabled={selection.isFull}
        onToggle={(id) => {
          handleToggleDish(id);
        }}
      />

      {/* Confirm modal */}
      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        onConfirm={handleConfirm}
        selectedDishes={selectedDishes}
        locale={locale}
        dict={dict}
      />

      {debug ? <DebugSwitch current={mode} onSwitch={setMode} dict={dict} /> : null}
    </>
  );
}

function EmptyFilter({ dict }: { dict: ReturnType<typeof pickMenuDict> }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-[var(--radius-lg)] border border-dashed border-[color:var(--color-forest)]/15 bg-[color:var(--color-paper)] p-12 text-center">
      <CookingPot className="h-8 w-8 text-[color:var(--color-forest)]/40" aria-hidden="true" />
      <p className="font-display text-lg font-semibold text-[color:var(--color-forest-deep)]">
        {dict.empty_title}
      </p>
      <p className="max-w-sm text-sm text-[color:var(--color-stone)]">{dict.empty_body}</p>
    </div>
  );
}


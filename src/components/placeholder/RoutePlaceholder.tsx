/**
 * Server-render-safe placeholder used by every foundation-scaffolded route.
 *
 * Feature agents own the actual page implementation. Foundation only puts
 * this placeholder so the build is green and routes resolve.
 */
export function RoutePlaceholder({
  title,
  hint,
}: {
  title: string;
  hint?: string;
}) {
  return (
    <section className="container-edge mx-auto flex min-h-[50vh] max-w-3xl flex-col justify-center py-20">
      <p className="eyebrow mb-3">Foodly</p>
      <h1 className="text-balance text-[length:var(--text-h1)]">{title}</h1>
      <p className="mt-4 text-[color:var(--color-stone)]">
        {hint ?? 'Page en construction.'}
      </p>
    </section>
  );
}

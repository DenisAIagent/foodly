import { Link } from '@/i18n/routing';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <section className="container-edge mx-auto flex min-h-[60vh] max-w-3xl flex-col items-start justify-center py-20">
      <p className="eyebrow mb-3">404</p>
      <h1 className="text-balance text-[length:var(--text-display)]">
        Cette page n&rsquo;existe pas.
      </h1>
      <p className="mt-4 max-w-prose text-[color:var(--color-stone)]">
        Le lien est peut-être incorrect, ou la page a été déplacée.
      </p>
      <div className="mt-8">
        <Button asChild variant="forest" size="md">
          <Link href="/">Retour à l&rsquo;accueil</Link>
        </Button>
      </div>
    </section>
  );
}

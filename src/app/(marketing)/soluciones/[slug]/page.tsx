import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IconArrow, IconCheck } from "@/components/landing/icons";
import { site } from "@/config/site";
import { getUseCase, useCases } from "@/features/use-cases/content";

export function generateStaticParams() {
  return useCases.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/soluciones/[slug]">): Promise<Metadata> {
  const useCase = getUseCase((await params).slug);
  if (!useCase) return {};
  const path = `/soluciones/${useCase.slug}`;
  return {
    title: useCase.title,
    description: useCase.description,
    alternates: { canonical: path },
    openGraph: { title: useCase.title, description: useCase.description },
  };
}

export default async function UseCasePage({
  params,
}: PageProps<"/soluciones/[slug]">) {
  const useCase = getUseCase((await params).slug);
  if (!useCase) notFound();
  const others = useCases.filter((u) => u.slug !== useCase.slug);

  return (
    <main id="contenido">
      <section className="bg-brand-50 pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="container-page max-w-3xl">
          <nav aria-label="Migas de pan" className="text-sm text-ink-soft">
            <Link href="/" className="hover:underline">
              Inicio
            </Link>{" "}
            /{" "}
            <Link href="/#ejemplos" className="hover:underline">
              Soluciones
            </Link>{" "}
            / <span aria-current="page">{useCase.name}</span>
          </nav>
          <p className="eyebrow mt-8">{useCase.area}</p>
          <h1 className="mt-4 text-[2.4rem] md:text-[3.2rem]">
            {useCase.title}
          </h1>
          <p className="mt-6 text-lg text-ink-soft md:text-xl">
            {useCase.intro}
          </p>
          <Link href="/#contacto" className="btn btn-primary mt-8 text-lg">
            Pedir diagnóstico gratuito
            <IconArrow className="size-5" />
          </Link>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-page grid max-w-5xl gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-[1.8rem]">Cómo se hace hoy</h2>
            <ul className="mt-6 grid gap-3">
              {useCase.today.map((t) => (
                <li
                  key={t}
                  className="rounded-2xl border border-peach-200 bg-peach-50 p-4"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-[1.8rem]">Cómo queda automatizado</h2>
            <ol className="mt-6 grid gap-5">
              {useCase.steps.map((s, i) => (
                <li
                  key={s.title}
                  className="rounded-2xl border border-brand-100 bg-white p-6"
                >
                  <p className="text-sm font-semibold text-brand-700">
                    Paso {i + 1}
                  </p>
                  <h3 className="mt-2 text-xl">{s.title}</h3>
                  <p className="mt-2 text-ink-soft">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-brand-50 py-16 md:py-24">
        <div className="container-page grid max-w-5xl gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-[1.8rem]">Qué necesitamos de ti</h2>
            <ul className="mt-6 grid gap-4">
              {useCase.youNeed.map((t) => (
                <li key={t} className="flex gap-3">
                  <IconCheck className="mt-1 size-5 shrink-0 text-brand-700" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-[1.8rem]">Lo que te decimos con claridad</h2>
            <ul className="mt-6 grid gap-4">
              {useCase.limits.map((t) => (
                <li key={t} className="flex gap-3">
                  <IconCheck className="mt-1 size-5 shrink-0 text-brand-700" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-page max-w-3xl">
          <h2 className="text-[1.8rem]">Preguntas frecuentes</h2>
          <dl className="mt-6 grid gap-6">
            {useCase.faqs.map((f) => (
              <div key={f.q}>
                <dt className="text-lg font-semibold">{f.q}</dt>
                <dd className="mt-2 text-ink-soft">{f.a}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-14 rounded-3xl bg-brand-900 p-8 text-white md:p-10">
            <h2 className="text-[1.8rem] text-white">¿Lo vemos con tu caso?</h2>
            <p className="mt-3 text-lg text-brand-100">
              En 30 minutos te decimos qué se puede quitar, cuánto costaría y
              cuándo estaría. Si no compensa, también te lo decimos.
            </p>
            <Link
              href="/#contacto"
              className="btn mt-6 bg-white text-brand-900 hover:bg-brand-50"
            >
              Pedir diagnóstico gratuito
              <IconArrow className="size-5" />
            </Link>
          </div>

          <h2 className="mt-16 text-xl">Otras cosas que automatizamos</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {others.map((u) => (
              <li key={u.slug}>
                <Link
                  href={`/soluciones/${u.slug}`}
                  className="inline-block rounded-full border border-brand-200 px-4 py-2 hover:border-brand-700"
                >
                  {u.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <StructuredData slug={useCase.slug} />
    </main>
  );
}

function StructuredData({ slug }: { slug: string }) {
  const useCase = getUseCase(slug);
  if (!useCase) return null;
  const url = `${site.url}/soluciones/${slug}`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: useCase.title,
        description: useCase.description,
        url,
        provider: { "@id": `${site.url}/#organization` },
        areaServed: { "@type": "Country", name: site.country },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: site.url },
          { "@type": "ListItem", position: 2, name: useCase.name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: useCase.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD built from our own constants
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

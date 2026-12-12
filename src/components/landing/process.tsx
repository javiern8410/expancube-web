import Link from "next/link";
import { IconArrow } from "./icons";
import { Section } from "./section";

const steps = [
  {
    when: "30 minutos",
    title: "Diagnóstico gratuito",
    text: "Una videollamada en la que nos cuentas cómo trabajáis. Salimos con una idea clara de qué se puede quitar y qué no compensa.",
  },
  {
    when: "En pocos días",
    title: "Propuesta con precio cerrado",
    text: "Por escrito: qué haremos, qué no, cuánto cuesta y cuándo estará. Sin letra pequeña ni horas abiertas.",
  },
  {
    when: "Cada semana",
    title: "Construcción a la vista",
    text: "Entregas pequeñas que puedes probar desde el primer momento. Si algo no encaja, se corrige antes de seguir.",
  },
  {
    when: "Y después",
    title: "Puesta en marcha y soporte",
    text: "Lo dejamos funcionando, formamos a tu equipo y, si quieres, nos quedamos a cargo con una cuota mensual.",
  },
];

export function Process() {
  return (
    <Section
      id="como-trabajamos"
      tone="tint"
      eyebrow="Cómo trabajamos"
      title="De la primera llamada a tenerlo funcionando"
      intro="Un proceso corto y por escrito, para que en cada paso sepas qué viene después y cuánto cuesta."
    >
      <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className="relative rounded-3xl border border-brand-100 bg-white p-7"
          >
            <div className="flex h-8 items-end gap-1" aria-hidden>
              {Array.from({ length: i + 1 }, (_, j) => (
                <span
                  // biome-ignore lint/suspicious/noArrayIndexKey: decorative pieces
                  key={j}
                  className="w-3 rounded-[4px]"
                  style={{
                    height: `${10 + j * 7}px`,
                    background:
                      j === 0
                        ? "#FFA078"
                        : ["#86A0EC", "#6681DB", "#3450B0"][j - 1],
                  }}
                />
              ))}
            </div>
            <p className="mt-6 text-sm font-semibold text-brand-700">
              Paso {i + 1} · {step.when}
            </p>
            <h3 className="mt-2 text-[1.4rem]">{step.title}</h3>
            <p className="mt-3 text-ink-soft">{step.text}</p>
          </li>
        ))}
      </ol>
      <div className="mt-10">
        <Link href="#contacto" className="btn btn-primary">
          Empezar por el paso 1
          <IconArrow className="size-5" />
        </Link>
      </div>
    </Section>
  );
}

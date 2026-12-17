import Link from "next/link";
import { site, whatsappUrl } from "@/config/site";
import { IconArrow, IconCheck, IconWhatsapp } from "./icons";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-50">
      <Pieces />
      <div className="container-page relative grid items-center gap-14 py-16 md:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
        <div className="animate-enter">
          <p className="eyebrow">
            Automatización y software a medida para pymes
          </p>
          <h1 className="mt-5 text-[2.6rem] sm:text-5xl lg:text-[3.6rem]">
            Quita a tu empresa el trabajo que no debería hacer nadie
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-soft sm:text-xl">
            Conectamos tus programas para que los datos se muevan solos y
            construimos el software que no encuentras hecho. Hablas siempre con{" "}
            {site.founder}, el ingeniero que lo programa, y sabes el precio
            antes de empezar.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="#contacto" className="btn btn-primary text-lg">
              Pedir diagnóstico gratuito
              <IconArrow className="size-5" />
            </Link>
            {site.contact.whatsapp && (
              <a
                href={whatsappUrl()}
                className="btn btn-secondary text-lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconWhatsapp className="size-5 text-[#1f8a4c]" />
                Escribir por WhatsApp
              </a>
            )}
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] text-ink-soft">
            {[
              "30 minutos por videollamada",
              "Sin compromiso",
              `Respuesta en ${site.contact.responseTime}`,
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <IconCheck className="size-4 text-brand-700" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <FlowMock />
      </div>
    </section>
  );
}

const steps = [
  {
    tag: "Correo",
    title: "Llega una factura de un proveedor",
    tone: "bg-peach-100 text-peach-800",
  },
  {
    tag: "Lectura",
    title: "Se leen fecha, importe, IVA y proveedor",
    tone: "bg-brand-100 text-brand-700",
  },
  {
    tag: "Contabilidad",
    title: "Se registra en tu programa de contabilidad",
    tone: "bg-brand-100 text-brand-700",
  },
  {
    tag: "Aviso",
    title: "Te escribe solo si falta algo",
    tone: "bg-brand-100 text-brand-700",
  },
];

// A small, honest picture of what an automation does. Labelled as an example.
function FlowMock() {
  return (
    <div
      className="animate-enter relative mx-auto w-full max-w-md [animation-delay:150ms]"
      aria-label="Ejemplo de automatización de facturas de proveedores"
      role="img"
    >
      <div className="rounded-3xl border border-brand-100 bg-white p-6 shadow-[0_30px_60px_-30px_rgba(23,34,79,0.35)]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-brand-700">Ejemplo</p>
            <p className="font-display text-xl font-bold">
              Facturas de proveedores
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6f4ec] px-3 py-1 text-sm font-semibold text-[#1d6b40]">
            <span className="size-2 rounded-full bg-[#2f9a5b]" />
            Activa
          </span>
        </div>
        <ol className="relative mt-6 flex flex-col gap-3">
          <span
            aria-hidden
            className="absolute top-6 bottom-6 left-[1.35rem] w-px bg-brand-200"
          >
            <span className="flow-dot" />
            <span className="flow-dot [animation-delay:1.6s]" />
          </span>
          {steps.map((step, i) => (
            <li
              key={step.tag}
              className="relative flex items-center gap-4 rounded-2xl border border-brand-100 bg-white p-3"
            >
              <span
                className={`relative z-10 flex size-11 shrink-0 items-center justify-center rounded-xl font-display text-lg font-bold ${step.tone}`}
              >
                {i + 1}
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-ink-soft">
                  {step.tag}
                </span>
                <span className="block font-medium leading-snug">
                  {step.title}
                </span>
              </span>
            </li>
          ))}
        </ol>
        <div className="mt-5 flex items-center justify-between rounded-2xl bg-brand-50 px-4 py-3 text-sm">
          <span className="text-ink-soft">Lo que antes se tecleaba a mano</span>
          <span className="font-semibold text-brand-700">ahora va solo</span>
        </div>
      </div>
    </div>
  );
}

// Decorative pieces from the brand symbol, growing towards the top right.
function Pieces() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 hidden lg:block"
    >
      <span className="absolute top-10 right-[6%] size-24 rounded-[1.6rem] bg-brand-100" />
      <span className="absolute top-40 right-[1.5%] size-12 rounded-2xl bg-brand-200" />
      <span className="absolute bottom-14 left-[46%] size-6 rounded-lg bg-peach-300" />
    </div>
  );
}

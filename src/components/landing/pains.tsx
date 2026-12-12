import Link from "next/link";
import { IconArrow } from "./icons";
import { Section } from "./section";

const pains = [
  "Copiáis los mismos datos de un programa a otro: del correo al Excel, del Excel a la contabilidad.",
  "Hay una hoja de cálculo clave que solo entiende una persona. Si se va de vacaciones, se para todo.",
  "Perseguís a clientes y proveedores por correo para que manden lo que falta.",
  "Pagáis un programa que hace mil cosas, menos la que de verdad necesitáis.",
  "Los informes de cada lunes llevan media mañana de copiar y pegar.",
  "Os habéis apañado con parches que funcionan… hasta que dejan de funcionar.",
];

export function Pains() {
  return (
    <Section
      eyebrow="¿Te suena?"
      title="Las tareas que se comen la semana sin que nadie lo note"
      intro="Ninguna parece grave por separado. Juntas, son horas de tu equipo que no se dedican a vender ni a atender clientes."
    >
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {pains.map((pain) => (
          <li
            key={pain}
            className="rounded-2xl border border-brand-100 bg-white p-6 text-[1.05rem] leading-relaxed"
          >
            {pain}
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-col items-start gap-4 rounded-3xl bg-brand-900 p-8 text-white md:flex-row md:items-center md:justify-between md:p-10">
        <p className="max-w-2xl font-display text-2xl leading-tight md:text-[1.75rem]">
          Si has asentido a dos o más, hay trabajo que se puede quitar. Te
          decimos cuál en 30 minutos.
        </p>
        <Link
          href="#contacto"
          className="btn shrink-0 bg-peach-400 text-brand-900 hover:bg-peach-300"
        >
          Pedir diagnóstico gratuito
          <IconArrow className="size-5" />
        </Link>
      </div>
    </Section>
  );
}

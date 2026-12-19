import Link from "next/link";
import { Section } from "./section";

const examples = [
  {
    area: "Administración",
    title: "Facturas de proveedores sin teclear",
    slug: "automatizar-facturas-de-proveedores",
    text: "Llegan al correo, se leen y se registran en la contabilidad. Tú solo revisas las dudosas.",
  },
  {
    area: "Ventas",
    title: "Presupuestos en minutos",
    slug: "automatizar-presupuestos",
    text: "Rellenas un formulario y sale el PDF con tu imagen, se envía y queda el seguimiento programado.",
  },
  {
    area: "Clientes",
    title: "Recordatorios que no olvidan",
    text: "Citas, pagos pendientes o documentos que faltan: el aviso sale solo por correo o WhatsApp.",
  },
  {
    area: "Dirección",
    title: "El informe del lunes, hecho",
    slug: "automatizar-informes",
    text: "Ventas, cobros y pedidos de la semana en tu correo, con los mismos números para todos.",
  },
  {
    area: "Tienda online",
    title: "Stock y pedidos sincronizados",
    text: "Lo que se vende en la web se descuenta en el almacén y el pedido llega a quien lo prepara.",
  },
  {
    area: "Equipo",
    title: "Altas y bajas sin olvidos",
    text: "Una persona nueva entra y se le crean cuentas, accesos y tareas de bienvenida de una vez.",
  },
];

export function Examples() {
  return (
    <Section
      id="ejemplos"
      eyebrow="Ejemplos"
      title="Lo que se puede automatizar en una empresa como la tuya"
      intro="Son ejemplos de trabajos habituales, no una lista cerrada. Si haces algo a mano más de una vez por semana, probablemente se pueda quitar."
    >
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {examples.map((ex, i) => (
          <li
            key={ex.title}
            className="card-lift rounded-2xl border border-brand-100 bg-white p-6"
          >
            <div className="flex items-center gap-3">
              <PieceBadge index={i} />
              <span className="text-sm font-semibold text-brand-700">
                {ex.area}
              </span>
            </div>
            <h3 className="mt-5 text-xl">{ex.title}</h3>
            <p className="mt-2 text-ink-soft">{ex.text}</p>
            {"slug" in ex && ex.slug && (
              <Link
                href={`/soluciones/${ex.slug}`}
                className="mt-4 inline-block py-1 font-semibold text-brand-700 underline-offset-4 hover:underline"
              >
                Cómo funciona<span className="sr-only">: {ex.title}</span> →
              </Link>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}

const tones = [
  "#FFA078",
  "#86A0EC",
  "#6681DB",
  "#3450B0",
  "#A8BDF7",
  "#FFBB97",
];

function PieceBadge({ index }: { index: number }) {
  return (
    <span
      aria-hidden
      className="flex size-9 items-end gap-0.5 rounded-xl bg-brand-50 p-1.5"
    >
      <span
        className="h-2 w-2 rounded-[3px]"
        style={{ background: tones[index % 6] }}
      />
      <span
        className="h-3.5 w-2 rounded-[3px]"
        style={{ background: tones[(index + 1) % 6] }}
      />
      <span
        className="h-5 w-2 rounded-[3px]"
        style={{ background: tones[(index + 3) % 6] }}
      />
    </span>
  );
}

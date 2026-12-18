import { IconCheck } from "./icons";
import { Section } from "./section";
import { ServiceLink } from "./service-link";

const plans = [
  {
    name: "Diagnóstico",
    price: "Gratis",
    note: "30 minutos por videollamada",
    items: [
      "Repasamos cómo trabajáis hoy",
      "Detectamos qué tareas se pueden quitar",
      "Te decimos con sinceridad si no compensa",
    ],
    cta: "Reservar diagnóstico",
    highlight: true,
  },
  {
    name: "Proyecto",
    price: "Precio cerrado",
    note: "Lo sabes antes de empezar",
    items: [
      "Propuesta por escrito con alcance y plazos",
      "Entregas semanales que puedes probar",
      "Código, documentación y formación incluidos",
    ],
    cta: "Pedir propuesta",
    highlight: false,
  },
  {
    name: "Mantenimiento",
    price: "Cuota mensual",
    note: "Opcional y sin permanencia",
    items: [
      "Vigilamos que todo siga funcionando",
      "Ajustes y pequeñas mejoras cada mes",
      "Respuesta prioritaria ante cualquier fallo",
    ],
    cta: "Preguntar por el mantenimiento",
    highlight: false,
  },
];

export function Engagement() {
  return (
    <Section
      eyebrow="Formas de trabajar"
      tone="peach"
      title="Empieza gratis y paga solo por lo que te ahorra trabajo"
      intro="Cada empresa es distinta, así que no publicamos tarifas genéricas. Lo que sí garantizamos es que conocerás el precio exacto antes de comprometerte."
    >
      <ul className="grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <li
            key={plan.name}
            className={`flex flex-col rounded-3xl border p-8 ${plan.highlight ? "border-brand-700 bg-white ring-2 ring-brand-700" : "border-peach-200 bg-white"}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xl">{plan.name}</h3>
              {plan.highlight && (
                <span className="whitespace-nowrap rounded-full bg-peach-100 px-3 py-1 text-sm font-semibold text-peach-800">
                  Por aquí se empieza
                </span>
              )}
            </div>
            <p className="mt-5 font-display text-[2.2rem] font-bold leading-none">
              {plan.price}
            </p>
            <p className="mt-2 text-ink-soft">{plan.note}</p>
            <ul className="mt-7 flex flex-col gap-3">
              {plan.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <IconCheck className="mt-1 size-5 shrink-0 text-brand-700" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-8">
              <ServiceLink
                service={plan.name === "Diagnóstico" ? "call" : "other"}
                className={`btn w-full ${plan.highlight ? "btn-primary" : "btn-secondary"}`}
              >
                {plan.cta}
              </ServiceLink>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

import { IconArrow, IconCheck } from "./icons";
import { Section } from "./section";
import { ServiceLink } from "./service-link";

export function Services() {
  return (
    <Section
      id="servicios"
      tone="tint"
      eyebrow="Servicios"
      title="Dos formas de quitarte trabajo de encima"
      intro="Primero miramos si basta con conectar lo que ya usas. Si no hay nada hecho que encaje, lo construimos."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <ServiceCard
          visual={<AutomationVisual />}
          name="Automatización empresarial"
          pitch="Tus programas se pasan los datos solos y las tareas repetitivas dejan de hacerse a mano."
          bullets={[
            "Conectamos correo, Excel o Google Sheets, CRM, contabilidad y tienda online",
            "Facturas, pedidos y documentos que se leen y se archivan solos",
            "Avisos y recordatorios automáticos a clientes y a tu equipo",
            "Informes que llegan a tu correo cada lunes sin que nadie los prepare",
          ]}
          fit="Para ti si usas varias herramientas que no se hablan entre sí."
          cta="Quiero automatizar"
          service="automation"
        />
        <ServiceCard
          visual={<SoftwareVisual />}
          name="Software a medida"
          pitch="La herramienta que tu empresa necesita, hecha para cómo trabajáis y no al revés."
          bullets={[
            "Paneles internos y herramientas de gestión que sustituyen al Excel crítico",
            "Portales para que tus clientes suban documentos, pidan o consulten",
            "Aplicaciones web que funcionan en el ordenador y en el móvil",
            "Integraciones con las APIs de tus proveedores y de la administración",
          ]}
          fit="Para ti si lo que buscas no existe o te obliga a cambiar tu forma de trabajar."
          cta="Quiero una herramienta a medida"
          service="custom-software"
        />
      </div>
    </Section>
  );
}

function ServiceCard(props: {
  visual: React.ReactNode;
  name: string;
  pitch: string;
  bullets: string[];
  fit: string;
  cta: string;
  service: "automation" | "custom-software";
}) {
  return (
    <article className="card-lift flex flex-col rounded-3xl border border-brand-100 bg-white p-7 md:p-9">
      <div className="h-36 rounded-2xl bg-brand-50">{props.visual}</div>
      <h3 className="mt-8 text-[1.75rem]">{props.name}</h3>
      <p className="mt-3 text-lg text-ink-soft">{props.pitch}</p>
      <ul className="mt-6 flex flex-col gap-3">
        {props.bullets.map((b) => (
          <li key={b} className="flex gap-3">
            <IconCheck className="mt-1 size-5 shrink-0 text-brand-700" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
      <p className="mt-6 rounded-xl bg-peach-50 px-4 py-3 text-[0.95rem] font-medium text-peach-800">
        {props.fit}
      </p>
      <div className="mt-auto pt-8">
        <ServiceLink
          service={props.service}
          className="btn btn-primary w-full sm:w-auto"
        >
          {props.cta}
          <IconArrow className="size-5" />
        </ServiceLink>
      </div>
    </article>
  );
}

// One input, a processor and three parallel lanes, with pulses on the lines.
function AutomationVisual() {
  return (
    <svg viewBox="0 0 400 144" className="size-full" aria-hidden>
      <g fill="none" stroke="#CAD7FF" strokeWidth="2">
        <path id="a1" d="M92 72 H170" />
        <path id="a2" d="M230 72 C260 72 260 32 300 32" />
        <path id="a3" d="M230 72 H300" />
        <path id="a4" d="M230 72 C260 72 260 112 300 112" />
      </g>
      <rect x="40" y="50" width="52" height="44" rx="12" fill="#FFA078" />
      <rect x="170" y="42" width="60" height="60" rx="14" fill="#3450B0" />
      <rect x="300" y="18" width="56" height="28" rx="9" fill="#A8BDF7" />
      <rect x="300" y="58" width="56" height="28" rx="9" fill="#86A0EC" />
      <rect x="300" y="98" width="56" height="28" rx="9" fill="#6681DB" />
      {["#a1", "#a2", "#a3", "#a4"].map((href, i) => (
        <circle key={href} r="4" fill="#E07445">
          <animateMotion
            dur="2.8s"
            begin={`${i * 0.35}s`}
            repeatCount="indefinite"
          >
            <mpath href={href} />
          </animateMotion>
        </circle>
      ))}
    </svg>
  );
}

// A small app window being assembled from brand pieces.
function SoftwareVisual() {
  return (
    <svg viewBox="0 0 400 144" className="size-full" aria-hidden>
      <rect
        x="70"
        y="16"
        width="260"
        height="112"
        rx="14"
        fill="#fff"
        stroke="#CAD7FF"
        strokeWidth="2"
      />
      <circle cx="88" cy="32" r="4" fill="#FFA078" />
      <circle cx="102" cy="32" r="4" fill="#CAD7FF" />
      <circle cx="116" cy="32" r="4" fill="#CAD7FF" />
      <rect x="86" y="48" width="56" height="64" rx="9" fill="#E4EBFF" />
      <rect x="152" y="48" width="160" height="18" rx="6" fill="#A8BDF7" />
      <rect x="152" y="72" width="120" height="14" rx="5" fill="#E4EBFF" />
      <rect x="152" y="92" width="76" height="20" rx="7" fill="#3450B0">
        <animate
          attributeName="width"
          values="40;76;76;40"
          dur="3.2s"
          repeatCount="indefinite"
        />
      </rect>
      <rect x="236" y="92" width="20" height="20" rx="6" fill="#FFA078" />
    </svg>
  );
}

import { IconPlus } from "./icons";
import { Section } from "./section";

export const faqs = [
  {
    q: "¿Cuánto cuesta?",
    a: "Depende de lo que haya que hacer, por eso empezamos con un diagnóstico gratuito. Después recibes una propuesta con precio cerrado: sabes exactamente lo que vas a pagar antes de decidir, y no hay extras por horas.",
  },
  {
    q: "¿Cuánto se tarda?",
    a: "Una automatización sencilla puede estar funcionando en una o dos semanas. Una herramienta a medida suele llevar varias semanas. En la propuesta te damos una fecha concreta y vas viendo avances cada semana.",
  },
  {
    q: "¿Tengo que cambiar los programas que ya uso?",
    a: "No, salvo que tú quieras. Lo normal es conectar las herramientas que ya tenéis (correo, Excel, contabilidad, CRM, tienda online) para que se pasen los datos solas.",
  },
  {
    q: "Mi empresa es pequeña. ¿Me compensa?",
    a: "Precisamente trabajamos con pymes y micropymes. Se puede empezar por una sola tarea que os quite horas cada semana. Si en el diagnóstico vemos que no compensa, te lo decimos.",
  },
  {
    q: "¿Qué pasa con mis datos y el RGPD?",
    a: "Usamos servidores en la Unión Europea siempre que es posible, firmamos contigo un contrato de encargado del tratamiento y solo accedemos a los datos imprescindibles para el proyecto.",
  },
  {
    q: "¿Y si un día dejamos de trabajar juntos?",
    a: "El código, las cuentas y los datos están a nombre de tu empresa y todo queda documentado. Cualquier otro profesional puede continuar el trabajo.",
  },
  {
    q: "¿Usáis inteligencia artificial?",
    a: "Sí, como herramienta de trabajo: un equipo de agentes nos ayuda a desarrollar y revisar más rápido. También la incorporamos a tus automatizaciones cuando aporta (por ejemplo, para leer facturas). Cada entrega la revisa una persona.",
  },
  {
    q: "¿Trabajáis en toda España?",
    a: "Sí. Estamos en Valencia y trabajamos en remoto con empresas de cualquier parte de España y, en español, también de fuera.",
  },
];

export function Faq() {
  return (
    <Section
      id="preguntas"
      eyebrow="Preguntas frecuentes"
      title="Lo que suelen preguntarnos antes de empezar"
    >
      <div className="grid gap-x-10 lg:grid-cols-2">
        {[faqs.slice(0, 4), faqs.slice(4)].map((col) => (
          <div key={col[0].q} className="border-t border-brand-100">
            {col.map((item) => (
              <details key={item.q} className="group border-b border-brand-100">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <IconPlus className="size-5 shrink-0 text-brand-700 transition-transform group-open:rotate-45" />
                </summary>
                <p className="pb-6 text-ink-soft">{item.a}</p>
              </details>
            ))}
          </div>
        ))}
      </div>
    </Section>
  );
}

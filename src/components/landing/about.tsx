import { ExpancubeSymbol } from "@/components/brand/logo";
import { site } from "@/config/site";
import { Section } from "./section";

const rows: [string, string, string, string][] = [
  [
    "Con quién hablas",
    "Con el equipo que lo hace",
    "Con un comercial o un jefe de proyecto",
    "Con nadie: lo haces tú",
  ],
  [
    "Precio",
    "Cerrado antes de empezar",
    "Por horas o con extras",
    "Tu tiempo, cada semana",
  ],
  [
    "Plazos",
    "Semanas, con entregas semanales",
    "Meses, según su agenda",
    "Nunca se termina",
  ],
  [
    "Tamaño del proyecto",
    "Desde una sola automatización",
    "Suele haber un mínimo alto",
    "—",
  ],
  [
    "Al terminar",
    "El código y los datos son tuyos",
    "Depende del contrato",
    "—",
  ],
];

export function About() {
  return (
    <Section
      id="nosotros"
      eyebrow="Quiénes somos"
      title="Un equipo especializado en cada parte del proyecto"
    >
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <div className="flex items-center gap-4">
            <span className="flex size-16 items-center justify-center rounded-2xl bg-brand-50">
              <ExpancubeSymbol className="size-10" />
            </span>
            <div>
              <p className="font-display text-xl font-bold">{site.name}</p>
              <p className="text-ink-soft">
                Automatización y software a medida
              </p>
            </div>
          </div>
          <div className="mt-7 flex flex-col gap-4 text-lg text-ink-soft">
            <p>
              {site.name} es un estudio pequeño a propósito. Cada proyecto lo
              lleva el mismo equipo desde la primera llamada hasta que lo
              dejamos funcionando, sin pasar de mano en mano.
            </p>
            <p>
              Tenemos especialistas en cada área que ofrecemos: automatización,
              desarrollo de software, diseño, textos y cumplimiento legal. Eso
              nos permite entregar en semanas lo que a una agencia le lleva
              meses, y cobrar como lo que somos: un estudio pequeño.
            </p>
            <p>
              Lo que no cambia: cada entrega se revisa antes de llegarte y
              siempre sabes con quién hablas.
            </p>
          </div>
        </div>
        {/* Phones: one card per aspect, so nothing hides behind a sideways scroll. */}
        <ul className="flex flex-col gap-3 sm:hidden">
          {rows.map(([aspect, us, agency, manual]) => (
            <li
              key={aspect}
              className="overflow-hidden rounded-2xl border border-brand-100"
            >
              <p className="bg-brand-50 px-4 py-3 font-semibold">{aspect}</p>
              <dl className="divide-y divide-brand-100 text-[0.95rem]">
                <div className="flex gap-3 bg-brand-900 px-4 py-3 text-white">
                  <dt className="w-28 shrink-0 font-semibold">Expancube</dt>
                  <dd className="font-medium">{us}</dd>
                </div>
                <div className="flex gap-3 px-4 py-3">
                  <dt className="w-28 shrink-0 text-ink-soft">
                    Agencia grande
                  </dt>
                  <dd className="text-ink-soft">{agency}</dd>
                </div>
                <div className="flex gap-3 px-4 py-3">
                  <dt className="w-28 shrink-0 text-ink-soft">Seguir a mano</dt>
                  <dd className="text-ink-soft">{manual}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
        <div className="hidden overflow-x-auto rounded-3xl border border-brand-100 sm:block">
          <table className="w-full min-w-[36rem] border-collapse text-left text-[0.95rem]">
            <caption className="sr-only">
              Comparativa entre Expancube, una agencia grande y hacerlo a mano
            </caption>
            <thead>
              <tr className="bg-brand-50">
                <th scope="col" className="p-4 font-semibold">
                  <span className="sr-only">Aspecto</span>
                </th>
                <th
                  scope="col"
                  className="bg-brand-900 p-4 font-semibold text-white"
                >
                  Expancube
                </th>
                <th scope="col" className="p-4 font-semibold">
                  Agencia grande
                </th>
                <th scope="col" className="p-4 font-semibold">
                  Seguir a mano
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([aspect, us, agency, manual]) => (
                <tr key={aspect} className="border-t border-brand-100">
                  <th scope="row" className="p-4 font-semibold">
                    {aspect}
                  </th>
                  <td className="bg-brand-50/60 p-4 font-medium">{us}</td>
                  <td className="p-4 text-ink-soft">{agency}</td>
                  <td className="p-4 text-ink-soft">{manual}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Section>
  );
}

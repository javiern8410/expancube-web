const items = [
  {
    title: "Precio cerrado",
    text: "Sabes lo que vas a pagar antes de empezar. Sin horas que se disparan.",
  },
  {
    title: "Hablas con quien lo hace",
    text: "Sin comerciales ni intermediarios: el ingeniero que lo programa te responde.",
  },
  {
    title: "El código y los datos son tuyos",
    text: "Todo documentado y a tu nombre. Si un día te vas, te lo llevas.",
  },
  {
    title: "Datos en la Unión Europea",
    text: "Servidores en la UE y tratamiento conforme al RGPD.",
  },
];

// Honest trust strip: commitments we can keep from day one, no fake logos or figures.
export function Guarantees() {
  return (
    <section
      aria-label="Nuestros compromisos"
      className="border-y border-brand-100 bg-white"
    >
      <ul className="container-page grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <li key={item.title} className="flex gap-3">
            <span
              aria-hidden
              className="mt-1.5 size-3 shrink-0 rounded-[0.25rem] bg-peach-400"
            />
            <span>
              <span className="block font-semibold">{item.title}</span>
              <span className="mt-1 block text-[0.95rem] text-ink-soft">
                {item.text}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

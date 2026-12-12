type Props = {
  id?: string;
  eyebrow: string;
  title: string;
  intro?: string;
  tone?: "white" | "tint" | "peach";
  children: React.ReactNode;
};

const tones = { white: "bg-white", tint: "bg-brand-50", peach: "bg-peach-50" };

export function Section({
  id,
  eyebrow,
  title,
  intro,
  tone = "white",
  children,
}: Props) {
  const headingId = id ? `${id}-titulo` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`${tones[tone]} py-20 md:py-28`}
    >
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={headingId} className="mt-4 text-[2.1rem] md:text-[2.6rem]">
            {title}
          </h2>
          {intro && <p className="mt-5 text-lg text-ink-soft">{intro}</p>}
        </div>
        <div className="mt-12 md:mt-14">{children}</div>
      </div>
    </section>
  );
}

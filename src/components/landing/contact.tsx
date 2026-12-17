import { site, whatsappUrl } from "@/config/site";
import { ContactForm } from "./contact-form";
import {
  IconCalendar,
  IconClock,
  IconLinkedin,
  IconMail,
  IconWhatsapp,
} from "./icons";
import { ServiceLink } from "./service-link";

export function Contact() {
  const channels = [
    ...(site.contact.whatsapp
      ? [
          {
            icon: <IconWhatsapp className="size-6 text-[#1f8a4c]" />,
            title: "WhatsApp",
            text: "La vía más rápida. Escríbenos y te contestamos por ahí.",
            action: "Abrir WhatsApp",
            href: whatsappUrl(),
            external: true,
          },
        ]
      : []),
    {
      icon: <IconMail className="size-6 text-brand-700" />,
      title: "Correo",
      text: site.contact.email,
      action: "Escribir un correo",
      href: `mailto:${site.contact.email}?subject=${encodeURIComponent("Quiero automatizar algo en mi empresa")}`,
      external: false,
    },
    ...(site.contact.linkedin
      ? [
          {
            icon: <IconLinkedin className="size-6 text-brand-700" />,
            title: "LinkedIn",
            text: "Si prefieres conocernos antes por ahí.",
            action: "Ver perfil",
            href: site.contact.linkedin,
            external: true,
          },
        ]
      : []),
  ];

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-titulo"
      className="bg-brand-50 py-20 md:py-28"
    >
      <div className="container-page grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <p className="eyebrow">Contacto</p>
          <h2
            id="contacto-titulo"
            className="mt-4 text-[2.1rem] md:text-[2.6rem]"
          >
            Cuéntanos qué os quita tiempo
          </h2>
          <p className="mt-5 text-lg text-ink-soft">
            Con dos líneas basta. Te respondo yo, {site.founder}, en{" "}
            {site.contact.responseTime}, y buscamos hueco para el diagnóstico
            gratuito.
          </p>

          <div className="mt-8 flex flex-col gap-3">
            <BookingCard />
            {channels.map((c) => (
              <a
                key={c.title}
                href={c.href}
                {...(c.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="card-lift group flex items-center gap-4 rounded-2xl border border-brand-100 bg-white p-5"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-50">
                  {c.icon}
                </span>
                <span className="flex-1">
                  <span className="block font-semibold">{c.title}</span>
                  <span className="block text-[0.95rem] text-ink-soft">
                    {c.text}
                  </span>
                </span>
                <span className="hidden text-sm font-semibold text-brand-700 group-hover:underline sm:block">
                  {c.action}
                </span>
              </a>
            ))}
          </div>

          <p className="mt-6 flex items-center gap-2 text-[0.95rem] text-ink-soft">
            <IconClock className="size-5" />
            {site.contact.hours}
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

function BookingCard() {
  const content = (
    <>
      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/15">
        <IconCalendar className="size-6" />
      </span>
      <span className="flex-1">
        <span className="block font-semibold">Reserva tu diagnóstico</span>
        <span className="block text-[0.95rem] text-brand-100">
          30 minutos por videollamada, gratis
        </span>
      </span>
    </>
  );
  const className =
    "card-lift flex items-center gap-4 rounded-2xl bg-brand-700 p-5 text-white hover:bg-[#2a4496]";
  return site.contact.bookingUrl ? (
    <a
      href={site.contact.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {content}
    </a>
  ) : (
    <ServiceLink service="call" className={className}>
      {content}
    </ServiceLink>
  );
}

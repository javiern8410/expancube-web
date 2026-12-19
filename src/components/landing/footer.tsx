import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { site } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-brand-900 text-brand-100">
      <div className="container-page grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-xs">
          <Logo inverted />
          <p className="mt-4 text-brand-200">
            Automatización y software a medida para pymes. Una persona al frente
            y un equipo de agentes detrás.
          </p>
        </div>
        <FooterCol title="Servicios">
          <FooterLink href="/#servicios">Automatización empresarial</FooterLink>
          <FooterLink href="/#servicios">Software a medida</FooterLink>
          <FooterLink href="/soluciones/de-excel-a-aplicacion-a-medida">
            De Excel a una aplicación
          </FooterLink>
          <FooterLink href="/#calculadora">Calculadora de ahorro</FooterLink>
          <FooterLink href="/#como-trabajamos">Cómo trabajamos</FooterLink>
        </FooterCol>
        <FooterCol title="Contacto">
          <FooterLink href={`mailto:${site.contact.email}`}>
            {site.contact.email}
          </FooterLink>
          <FooterLink href="/#contacto">Formulario</FooterLink>
          <span className="text-brand-200">{site.contact.hours}</span>
        </FooterCol>
        <FooterCol title="Legal">
          <FooterLink href="/aviso-legal">Aviso legal</FooterLink>
          <FooterLink href="/privacidad">Política de privacidad</FooterLink>
          <FooterLink href="/cookies">Política de cookies</FooterLink>
        </FooterCol>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-sm text-brand-200 md:flex-row md:justify-between">
          <p>
            © {site.since} {site.name}. {site.legal.holder}
            {site.legal.taxId && ` · ${site.legal.taxId}`}
          </p>
          <p>Hecho en Valencia, con datos alojados en la Unión Europea.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="font-sans text-sm font-semibold tracking-normal text-white">
        {title}
      </h2>
      <ul className="mt-4 flex flex-col gap-1">
        {(Array.isArray(children) ? children : [children]).map((child, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: static list
          <li key={i}>{child}</li>
        ))}
      </ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-block py-1 hover:text-white hover:underline underline-offset-4"
    >
      {children}
    </Link>
  );
}

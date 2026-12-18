import { site } from "@/config/site";

export function LegalPage({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <main id="contenido" className="bg-white py-16 md:py-24">
      <article className="container-page max-w-3xl">
        <p className="eyebrow">Información legal</p>
        <h1 className="mt-4 text-4xl md:text-5xl">{title}</h1>
        <p className="mt-4 text-ink-soft">
          Última actualización: {site.legal.lastUpdated}
        </p>
        <div className="prose-legal mt-10 text-[1.05rem] text-ink">
          {children}
        </div>
      </article>
    </main>
  );
}

export function HolderData() {
  return (
    <ul>
      <li>Titular: {site.legal.holder}</li>
      {site.legal.taxId && <li>NIF: {site.legal.taxId}</li>}
      {site.legal.address && <li>Domicilio: {site.legal.address}</li>}
      <li>
        Correo electrónico:{" "}
        <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
      </li>
      <li>Nombre comercial: {site.name}</li>
      {site.legal.registry && <li>Datos registrales: {site.legal.registry}</li>}
    </ul>
  );
}

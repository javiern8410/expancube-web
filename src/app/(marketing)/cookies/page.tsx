import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Política de cookies",
  description:
    "La web de Expancube no instala cookies de analítica ni de publicidad, así que no necesita aviso de aceptación.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <LegalPage title="Política de cookies">
      <h2>Resumen</h2>
      <p>
        <strong>
          Esta web no instala cookies de analítica, publicidad ni redes
          sociales.
        </strong>{" "}
        Por eso no te mostramos un aviso para aceptarlas: no hay nada que
        aceptar.
      </p>

      <h2>Qué son las cookies</h2>
      <p>
        Son pequeños archivos que una web guarda en tu navegador para recordar
        información sobre tu visita. El artículo 22.2 de la LSSI-CE exige pedir
        tu consentimiento antes de usarlas, salvo las que son estrictamente
        necesarias para prestar el servicio que pides.
      </p>

      <h2>Cookies que usamos</h2>
      <p>
        Ninguna propia. La plataforma de alojamiento puede usar mecanismos
        técnicos estrictamente necesarios para entregar la página de forma
        segura (por ejemplo, para protegerla de ataques). Están exentos de
        consentimiento y no sirven para seguirte ni para crear un perfil.
      </p>
      <p>
        Las tipografías se sirven desde nuestro propio dominio, así que tu
        navegador no se conecta a Google Fonts ni a otros terceros al cargar la
        web.
      </p>

      <h2>Medición de visitas sin cookies</h2>
      <p>
        Usamos Vercel Web Analytics para saber cuántas personas visitan la web y
        qué páginas les resultan útiles. No instala cookies ni guarda nada en tu
        navegador: cada visita se agrupa con un identificador calculado a partir
        de la propia petición, que se renueva cada día, así que no podemos
        reconocerte en otra visita ni en otra web. Solo vemos datos agregados.
      </p>

      <h2>Enlaces externos</h2>
      <p>
        Si pulsas en WhatsApp, LinkedIn o en un enlace de reserva, sales de esta
        web y se aplican las políticas de cookies de esos servicios.
      </p>

      <h2>Si esto cambia</h2>
      <p>
        Si en el futuro añadimos cualquier cookie no necesaria, actualizaremos
        esta política y te pediremos permiso antes de instalarla, con la opción
        de rechazarla tan fácilmente como aceptarla.
      </p>
      <p>
        Más información sobre cómo tratamos tus datos en la{" "}
        <Link href="/privacidad">política de privacidad</Link>.
      </p>
    </LegalPage>
  );
}

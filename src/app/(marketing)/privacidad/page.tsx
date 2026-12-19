import type { Metadata } from "next";
import Link from "next/link";
import { HolderData, LegalPage } from "@/components/legal/legal-page";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description:
    "Qué datos tratamos cuando contactas con Expancube, para qué, durante cuánto tiempo y cómo ejercer tus derechos.",
  alternates: { canonical: "/privacidad" },
};

export default function PrivacidadPage() {
  return (
    <LegalPage title="Política de privacidad">
      <p>
        Aquí te explicamos, de forma clara, qué datos tratamos cuando nos
        contactas, para qué y qué derechos tienes, conforme al Reglamento (UE)
        2016/679 (RGPD) y a la Ley Orgánica 3/2018 de protección de datos
        personales y garantía de los derechos digitales (LOPDGDD).
      </p>

      <h2>1. Responsable del tratamiento</h2>
      <HolderData />

      <h2>2. Qué datos tratamos</h2>
      <p>Solo los que nos das al contactarnos:</p>
      <ul>
        <li>
          Formulario: nombre, email, empresa y teléfono (estos dos, opcionales),
          el servicio que te interesa y tu mensaje.
        </li>
        <li>
          Correo, WhatsApp o llamada: los datos que incluyas en tu mensaje.
        </li>
        <li>
          Datos técnicos mínimos que genera cualquier visita (dirección IP,
          navegador, página desde la que llegas), que el proveedor de
          alojamiento usa por seguridad.
        </li>
        <li>
          Estadísticas de visitas: qué páginas se ven, desde qué tipo de
          dispositivo y país, y de qué web se llega. Se recogen sin cookies y de
          forma agregada: no sabemos quién eres ni podemos seguirte entre días o
          entre webs.
        </li>
      </ul>
      <p>
        No tratamos categorías especiales de datos ni datos de menores de 14
        años.
      </p>

      <h2>3. Para qué y con qué base legal</h2>
      <table className="stack-on-phones">
        <thead>
          <tr>
            <th scope="col">Finalidad</th>
            <th scope="col">Base legal</th>
            <th scope="col">Cuánto tiempo</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Responder a tu solicitud y organizar el diagnóstico</td>
            <td>Tu consentimiento (art. 6.1.a RGPD)</td>
            <td>
              El necesario para atenderte y, como máximo, 12 meses si no
              llegamos a trabajar juntos
            </td>
          </tr>
          <tr>
            <td>Preparar una propuesta o presupuesto que nos pidas</td>
            <td>
              Aplicación de medidas precontractuales a petición tuya (art. 6.1.b
              RGPD)
            </td>
            <td>
              Mientras la propuesta esté vigente y, después, el plazo anterior
            </td>
          </tr>
          <tr>
            <td>Si nos contratas: gestionar el proyecto y facturar</td>
            <td>
              Ejecución del contrato y obligaciones legales (art. 6.1.b y 6.1.c
              RGPD)
            </td>
            <td>
              Lo que dure la relación y los plazos que exige la ley (fiscal y
              mercantil)
            </td>
          </tr>
          <tr>
            <td>Proteger la web frente a abusos y spam</td>
            <td>Interés legítimo (art. 6.1.f RGPD)</td>
            <td>El imprescindible para ese fin</td>
          </tr>
          <tr>
            <td>Contar las visitas y saber qué contenidos son útiles</td>
            <td>Interés legítimo (art. 6.1.f RGPD)</td>
            <td>
              Solo se guardan datos agregados; el identificador técnico de cada
              visita se borra a diario
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        No usamos tus datos para enviarte publicidad ni tomamos decisiones
        automatizadas que te afecten. Puedes retirar tu consentimiento cuando
        quieras, sin que afecte a lo tratado antes.
      </p>

      <h2>4. A quién se comunican</h2>
      <p>
        No vendemos ni cedemos tus datos. Solo acceden a ellos los proveedores
        que necesitamos para que la web funcione, como encargados del
        tratamiento y con contrato:
      </p>
      <ul>
        <li>
          Alojamiento de la web y estadísticas de visitas: Vercel Inc.
          (funciones en la región de Fráncfort, Alemania).
        </li>
        <li>Base de datos: Neon (región de Fráncfort, Alemania).</li>
        <li>
          Correo electrónico y mensajería que uses para escribirnos (por
          ejemplo, WhatsApp).
        </li>
      </ul>
      <p>
        Algunos de estos proveedores tienen su sede en Estados Unidos. Cuando
        hay una transferencia internacional, se ampara en el Marco de Privacidad
        de Datos UE-EE. UU. o en las cláusulas contractuales tipo aprobadas por
        la Comisión Europea.
      </p>
      <p>Solo comunicaremos datos a autoridades cuando una ley nos obligue.</p>

      <h2>5. Tus derechos</h2>
      <p>
        Puedes pedir acceso a tus datos, su rectificación o supresión, la
        limitación del tratamiento, la portabilidad y oponerte al tratamiento.
        Escríbenos a{" "}
        <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>{" "}
        indicando qué derecho quieres ejercer; te responderemos en el plazo
        máximo de un mes.
      </p>
      <p>
        Si crees que no hemos tratado bien tus datos, puedes reclamar ante la
        Agencia Española de Protección de Datos (
        <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">
          www.aepd.es
        </a>
        ).
      </p>

      <h2>6. Seguridad</h2>
      <p>
        Aplicamos medidas técnicas y organizativas proporcionadas: conexiones
        cifradas (HTTPS), acceso restringido a los datos, servidores en la Unión
        Europea y conservación mínima.
      </p>

      <h2>7. Cookies</h2>
      <p>
        Esta web no usa cookies de analítica ni de publicidad. Las estadísticas
        de visitas se miden sin cookies. Lo explicamos en la{" "}
        <Link href="/cookies">política de cookies</Link>.
      </p>

      <h2>8. Cambios</h2>
      <p>
        Si cambiamos esta política, actualizaremos la fecha de arriba. Si el
        cambio es importante, lo indicaremos de forma visible en la web.
      </p>
    </LegalPage>
  );
}

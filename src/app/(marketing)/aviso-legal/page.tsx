import type { Metadata } from "next";
import Link from "next/link";
import { HolderData, LegalPage } from "@/components/legal/legal-page";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Aviso legal y datos del titular",
  description:
    "Aviso legal de Expancube: titular del sitio web, condiciones de uso, propiedad intelectual y responsabilidad conforme a la LSSI-CE.",
  alternates: { canonical: "/aviso-legal" },
};

export default function AvisoLegalPage() {
  return (
    <LegalPage title="Aviso legal">
      <h2>1. Quién está detrás de esta web</h2>
      <p>
        En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de
        servicios de la sociedad de la información y de comercio electrónico
        (LSSI-CE), te informamos de los datos del titular de este sitio web:
      </p>
      <HolderData />

      <h2>2. Objeto</h2>
      <p>
        Esta web presenta los servicios de automatización empresarial y
        desarrollo de software a medida de {site.name} y permite contactar con
        nosotros. Navegar por ella te atribuye la condición de usuario e implica
        aceptar este aviso legal.
      </p>

      <h2>3. Uso de la web</h2>
      <p>
        Te comprometes a usar la web de forma lícita, sin dañar su
        funcionamiento ni los derechos de terceros, y a no enviar a través del
        formulario contenidos ilícitos, ofensivos o publicidad no solicitada.
      </p>

      <h2>4. Propiedad intelectual e industrial</h2>
      <p>
        Los textos, el diseño, el logotipo, los gráficos y el código de esta web
        pertenecen a {site.name} o se usan con licencia. Las tipografías Funnel
        Display y Funnel Sans se usan bajo la licencia SIL Open Font License
        1.1. No está permitido reproducir, distribuir ni transformar estos
        contenidos sin autorización, salvo para uso personal y privado.
      </p>

      <h2>5. Responsabilidad</h2>
      <p>
        Procuramos que la información de la web sea correcta y esté actualizada,
        pero no garantizamos la ausencia de errores ni la disponibilidad
        continua del sitio. Los ejemplos de automatizaciones son orientativos:
        el alcance y el precio de cada proyecto se fijan por escrito en su
        propuesta.
      </p>
      <p>
        Si la web contiene enlaces a sitios de terceros (por ejemplo, WhatsApp o
        LinkedIn), no somos responsables de sus contenidos ni de sus políticas.
      </p>

      <h2>6. Protección de datos y cookies</h2>
      <p>
        El tratamiento de tus datos personales se explica en la{" "}
        <Link href="/privacidad">política de privacidad</Link> y el uso de
        cookies en la <Link href="/cookies">política de cookies</Link>.
      </p>

      <h2>7. Legislación aplicable</h2>
      <p>
        Este aviso legal se rige por la legislación española. Para cualquier
        controversia, las partes se someten a los juzgados y tribunales que
        correspondan conforme a la ley; si eres consumidor, los de tu domicilio.
      </p>
    </LegalPage>
  );
}

import { site } from "@/config/site";
import { useCases } from "@/features/use-cases/content";

// Short summary of the site for AI assistants (llmstxt.org).
export function GET() {
  const body = [
    `# ${site.name} · ${site.tagline}`,
    "",
    "> Automatizamos las tareas repetitivas de pymes españolas y creamos software a medida. Precio cerrado, trato directo con el equipo que lo hace y diagnóstico gratuito.",
    "",
    `Trabajamos desde ${site.city} (${site.country}) para toda España.`,
    "",
    "## Páginas",
    "",
    `- [Inicio: servicios, ejemplos, forma de trabajar y preguntas frecuentes](${site.url}/)`,
    ...useCases.map(
      (u) =>
        `- [${u.title}](${site.url}/soluciones/${u.slug}): ${u.description}`,
    ),
    `- [Aviso legal](${site.url}/aviso-legal)`,
    `- [Política de privacidad](${site.url}/privacidad)`,
    `- [Política de cookies](${site.url}/cookies)`,
    "",
    "## Contacto",
    "",
    `- Formulario: ${site.url}/#contacto`,
    `- Correo: ${site.contact.email}`,
    "",
  ].join("\n");
  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}

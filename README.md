# expancube-web

Web corporativa de Expancube: automatización empresarial y software a medida para pymes.
Next.js 16 + PostgreSQL (Drizzle), creada a partir de la plantilla `expancube-starter`.

## Antes de publicar

Rellena en [`src/config/site.ts`](src/config/site.ts) todo lo marcado con `PENDIENTE`:

- [ ] Titular, NIF y domicilio (los exige la LSSI-CE en el aviso legal y la privacidad).
- [ ] Datos registrales, solo si la empresa es una SL.
- [ ] Número real de WhatsApp y teléfono.
- [ ] Buzón `hola@expancube.es` creado (requiere registrar el dominio).
- [ ] Opcional: enlace de reserva (Cal.com, Calendly...) y perfil de LinkedIn. Si se dejan vacíos, no se muestran.
- [ ] Confirmar las promesas de la web: respuesta en menos de 24 h laborables, precio cerrado, entregas semanales, horario.
- [ ] Revisión de los textos legales por un profesional (son un borrador; ver `docs/landing.md`).
- [ ] Contratos de encargado del tratamiento aceptados con Vercel y Neon.

## Arrancar en local

Requisitos: Node 22 o superior (recomendado 26 LTS), pnpm y Docker.

```bash
pnpm install
docker compose up -d            # Postgres local en el puerto 5432
cp .env.example .env.local
pnpm db:migrate                 # crea la tabla de solicitudes de contacto
pnpm dev                        # http://localhost:3000
```

Sin base de datos la web se ve igual; solo falla el envío del formulario.

## Recibir los contactos

Cada solicitud se guarda en la tabla `leads`. Hay dos avisos opcionales, que se pueden combinar:

- **Correo (Resend):** pon `RESEND_API_KEY` (en Vercel se llama `EXPAND_CUBE_RESEND`; vale cualquiera de los dos) y `LEAD_NOTIFY_EMAIL`. Resend guarda sus datos en EE. UU., así que el
  correo no lleva datos personales: solo el servicio pedido y el enlace de `LEAD_ADMIN_URL` para ver la solicitud.
  Sin dominio verificado, solo se puede enviar al correo con el que se creó la cuenta de Resend. Con el dominio
  verificado, cambia el remitente en `LEAD_NOTIFY_FROM`.
- **Webhook:** pon en `LEAD_WEBHOOK_URL` uno de Slack, Discord, Make o n8n. Envía la solicitud completa, así que
  antes hay que añadir ese proveedor a la política de privacidad.

Si un aviso falla, la solicitud no se pierde: queda guardada y se registra el error.

## Scripts

| Script                             | Qué hace                                             |
| ---------------------------------- | ---------------------------------------------------- |
| `pnpm dev`                         | Servidor de desarrollo                               |
| `pnpm build` / `pnpm start`        | Build y servidor de producción                       |
| `pnpm lint` / `pnpm format`        | Biome: comprobar / arreglar lint y formato           |
| `pnpm typecheck`                   | Genera los tipos de rutas y ejecuta `tsc`            |
| `pnpm test`                        | Tests unitarios con Vitest                           |
| `pnpm test:int`                    | Contrato del repositorio contra Postgres real        |
| `pnpm e2e`                         | Tests end-to-end (escritorio y móvil) con Playwright |
| `pnpm db:generate --name <cambio>` | Genera una migración desde `src/db/schema.ts`        |
| `pnpm db:migrate`                  | Aplica las migraciones pendientes                    |

Para usar el Chrome instalado en lugar del de Playwright: `CHROME_PATH=/ruta/a/chrome pnpm e2e`.

## Subir a GitHub

```bash
gh repo create expancube-web --private --source=. --push
# o, con el repo ya creado:
git remote add origin git@github.com:<usuario>/expancube-web.git && git push -u origin main
```

## Desplegar

En producción desde el 2026-12-17: https://expancube-web.vercel.app (Vercel, plan Hobby) con la base de datos
`expancube-web-db` de Neon (Frankfurt), creada y conectada desde la pestaña Storage de Vercel.

1. Cada push a `main` publica en producción. Las demás ramas generan vistas previas protegidas, sin base de datos
   (el formulario falla en ellas a propósito, para no mezclar pruebas con contactos reales).
2. Las migraciones pendientes se aplican solas en el build de producción (`vercel-build` en `package.json`).
   Si una falla, no se publica.
3. Las variables de Neon las gestiona la integración. Opcionales: `NEXT_PUBLIC_SITE_URL` (solo si no vale el
   dominio de producción de Vercel) y `LEAD_WEBHOOK_URL`.
4. `vercel.json` fija las funciones en `fra1`, junto a la base de datos.

## Estructura

```
src/
├── app/
│   ├── (marketing)/          home, aviso legal, privacidad, cookies y la Server Action del formulario
│   ├── opengraph-image.tsx   imagen para compartir en redes
│   ├── sitemap.ts, robots.ts
│   └── icon.svg              favicon con el símbolo de la marca
├── components/landing/       una sección por fichero (hero, servicios, proceso, FAQ, contacto...)
├── components/legal/         plantilla de las páginas legales
├── config/site.ts            datos de empresa y contacto (único sitio que hay que tocar)
├── modules/leads/            formulario de contacto, Hexagonal (dominio, casos de uso, adaptadores)
├── db/                       esquema y cliente de Drizzle
└── lib/env.ts                variables de entorno validadas
```

Arquitectura y regla de base de datos intercambiable: [docs/arquitectura.md](docs/arquitectura.md).
Estructura de conversión, decisiones de copy y notas legales: [docs/landing.md](docs/landing.md).

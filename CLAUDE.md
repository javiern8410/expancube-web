# expancube-web

Web corporativa (landing) de Expancube, creada a partir de `expancube-starter`. Stack aprobado el 2026-12-12 (ver `cubecompany/memoria/decisiones.md`). Sin login: Better Auth se ha quitado porque la web no tiene zona privada.

@AGENTS.md

## Stack

- Next.js 16 (App Router, Server Actions, `proxy.ts`), React 19, TypeScript 7 strict. Node 26 LTS, pnpm.
- PostgreSQL: Neon (región `aws-eu-central-1`, Frankfurt) en producción; `docker compose up -d` en local.
- Drizzle ORM con `node-postgres`. Esquema en `src/db/schema.ts`, migraciones en `drizzle/` (se versionan).
- Tailwind CSS 4 con los tokens de marca en `src/app/globals.css`. Componentes shadcn/ui en `src/components/ui/` cuando hagan falta (`pnpm dlx shadcn@latest add <componente>`).
- Zod para validar entradas y variables de entorno (`src/lib/env.ts`).
- Biome (lint y formato), Vitest (`src/**/*.test.ts`), Playwright (`e2e/`).
- Vercel, funciones en `fra1` (`vercel.json`).

## Reglas

- Código, nombres y commits en inglés; documentación para Javier en español.
- Arquitectura según complejidad (ver `docs/arquitectura.md`): nivel 1 simple en `src/features/<dominio>/`; nivel 2 Hexagonal y nivel 3 Clean Architecture en `src/modules/<contexto>/`. Empieza por el nivel más bajo que cubra el caso y justifica la elección en el `arquitectura.md` del producto.
- **La BD es intercambiable:** solo `src/db/`, `infrastructure/` y `*.repository.ts` importan Drizzle o `@/db`. La lógica usa repositorios con tipos propios (nada de `$inferSelect` fuera de infraestructura) y cada repositorio tiene test de contrato.
- Dentro de un módulo, `domain/` y `application/` no importan frameworks ni BD; Biome lo hace cumplir. Fuera del módulo, importa solo `@/modules/<nombre>`.
- Valida en el servidor toda entrada (el dominio de `leads` valida el formulario de contacto).
- Cambios de esquema: editar `schema.ts`, `pnpm db:generate --name <cambio>`, revisar el SQL y commitearlo. Nunca `drizzle-kit push` contra producción.
- Antes de abrir un PR: `pnpm lint && pnpm typecheck && pnpm test && pnpm test:int && pnpm build`.
- Secretos solo en `.env.local` y en las variables de entorno de Vercel. Nunca en el repo.
- Sin despliegues a producción, borrados de datos ni servicios de pago sin aprobación de Javier.

## Web

- Textos en español de España, tono de `cubecompany/docs/marca/tono-de-voz.md`. Sin cifras, clientes ni testimonios inventados.
- Datos de empresa y contacto solo en `src/config/site.ts`.
- Sin cookies no necesarias. Si se añade analítica, comprobar si cumple la exención de la AEPD para medición de audiencia (Guía de enero de 2024); si no la cumple, banner de consentimiento. En ambos casos, actualizar `/cookies` y `/privacidad`. Hoy usamos Vercel Web Analytics, que la cumple: solo contar visitas, sin eventos con datos personales.

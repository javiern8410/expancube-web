"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import {
  type ContactState,
  contactAction,
} from "@/app/(marketing)/contact-action";
import { IconArrow, IconCheck } from "./icons";

const initial: ContactState = { status: "idle" };

const services = [
  { value: "automation", label: "Automatizar tareas" },
  { value: "custom-software", label: "Software a medida" },
  { value: "call", label: "Una llamada para el diagnóstico" },
  { value: "other", label: "Aún no lo sé / otra cosa" },
];

const field =
  "w-full rounded-xl border border-brand-200 bg-white px-4 py-3 text-base text-ink placeholder:text-ink-soft/70 transition-colors focus:border-brand-700 focus:outline-none aria-[invalid=true]:border-peach-600";

export function ContactForm() {
  const [state, action, pending] = useActionState(contactAction, initial);
  const [service, setService] = useState("automation");
  const [startedAt, setStartedAt] = useState("");
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setStartedAt(String(Date.now()));
    // Preselect the service of any "[data-service]" link that brings the visitor here.
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest<HTMLElement>(
        "[data-service]",
      );
      if (link?.dataset.service) setService(link.dataset.service);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus();
    if (state.values?.service) setService(state.values.service);
  }, [state]);

  if (state.status === "ok") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="flex flex-col items-start gap-4 rounded-3xl border border-brand-100 bg-white p-8 md:p-10"
      >
        <span className="flex size-12 items-center justify-center rounded-2xl bg-[#e6f4ec] text-[#1d6b40]">
          <IconCheck className="size-7" />
        </span>
        <h3 className="text-2xl">Mensaje enviado</h3>
        <p className="text-lg text-ink-soft">{state.message}</p>
      </div>
    );
  }

  const err = state.fields ?? {};
  const v = state.values ?? {};

  return (
    <form
      action={action}
      noValidate
      className="rounded-3xl border border-brand-100 bg-white p-6 md:p-9"
      aria-describedby="form-privacy"
    >
      <div
        ref={statusRef}
        tabIndex={-1}
        aria-live="polite"
        className={
          state.status === "error"
            ? "mb-6 rounded-xl bg-peach-50 px-4 py-3 font-medium text-peach-800"
            : "sr-only"
        }
      >
        {state.status === "error" ? state.message : ""}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Nombre" error={err.name}>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            defaultValue={v.name}
            aria-invalid={!!err.name}
            aria-describedby={err.name ? "name-error" : undefined}
            className={field}
          />
        </Field>
        <Field id="email" label="Email" error={err.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={v.email}
            aria-invalid={!!err.email}
            aria-describedby={err.email ? "email-error" : undefined}
            className={field}
          />
        </Field>
        <Field id="company" label="Empresa" optional>
          <input
            id="company"
            name="company"
            autoComplete="organization"
            defaultValue={v.company}
            className={field}
          />
        </Field>
        <Field id="phone" label="Teléfono" optional error={err.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            defaultValue={v.phone}
            aria-invalid={!!err.phone}
            aria-describedby={err.phone ? "phone-error" : undefined}
            className={field}
          />
        </Field>
      </div>

      <fieldset className="mt-6">
        <legend className="mb-3 font-semibold">¿Qué necesitas?</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {services.map((s) => (
            <label
              key={s.value}
              className="flex cursor-pointer items-center gap-3 rounded-xl border border-brand-200 px-4 py-3 transition-colors has-[:checked]:border-brand-700 has-[:checked]:bg-brand-50"
            >
              <input
                type="radio"
                name="service"
                value={s.value}
                checked={service === s.value}
                onChange={() => setService(s.value)}
                className="size-4 shrink-0 accent-brand-700"
              />
              {s.label}
            </label>
          ))}
        </div>
        {err.service && (
          <p className="mt-2 text-sm font-medium text-peach-800">
            {err.service}
          </p>
        )}
      </fieldset>

      <div className="mt-6">
        <Field
          id="message"
          label="¿Qué tarea os quita más tiempo?"
          error={err.message}
        >
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            defaultValue={v.message}
            placeholder="Por ejemplo: cada semana pasamos a mano los pedidos del correo al programa de facturación."
            aria-invalid={!!err.message}
            aria-describedby={err.message ? "message-error" : undefined}
            className={field}
          />
        </Field>
      </div>

      {/* Honeypot: hidden from people, tempting for bots. */}
      <div
        aria-hidden
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
      >
        <label htmlFor="website">No rellenes este campo</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="started_at" value={startedAt} />

      <div className="mt-6">
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            name="consent"
            required
            aria-invalid={!!err.consent}
            aria-describedby={err.consent ? "consent-error" : undefined}
            className="mt-1 size-5 shrink-0 accent-brand-700"
          />
          <span>
            He leído la{" "}
            <Link
              href="/privacidad"
              className="font-medium text-brand-700 underline underline-offset-4"
            >
              política de privacidad
            </Link>{" "}
            y acepto que uséis mis datos para responder a mi solicitud.
          </span>
        </label>
        {err.consent && (
          <p
            id="consent-error"
            className="mt-2 text-sm font-medium text-peach-800"
          >
            {err.consent}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="btn btn-primary mt-7 w-full text-lg disabled:opacity-70 sm:w-auto"
      >
        {pending ? "Enviando…" : "Enviar y pedir diagnóstico"}
        {!pending && <IconArrow className="size-5" />}
      </button>

      <p
        id="form-privacy"
        className="mt-6 text-sm leading-relaxed text-ink-soft"
      >
        <strong className="font-semibold text-ink">Protección de datos:</strong>{" "}
        el responsable es Expancube. Usamos tus datos solo para responder a tu
        solicitud y, si lo pides, preparar un presupuesto. No los cedemos a
        nadie salvo a los proveedores que alojan la web. Puedes acceder,
        rectificar o suprimir tus datos y ejercer otros derechos como se explica
        en la{" "}
        <Link href="/privacidad" className="underline underline-offset-4">
          política de privacidad
        </Link>
        .
      </p>
    </form>
  );
}

function Field({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-semibold">
        {label}{" "}
        {optional && (
          <span className="font-normal text-ink-soft">(opcional)</span>
        )}
      </label>
      {children}
      {error && (
        <p
          id={`${id}-error`}
          className="mt-2 text-sm font-medium text-peach-800"
        >
          {error}
        </p>
      )}
    </div>
  );
}

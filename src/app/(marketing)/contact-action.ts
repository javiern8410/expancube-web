"use server";

import { checkBotId } from "botid/server";
import { headers } from "next/headers";
import {
  InvalidLeadError,
  type LeadField,
  LeadsOverloadedError,
  submitLead,
  TooManyLeadsError,
} from "@/modules/leads";

export type ContactState = {
  status: "idle" | "ok" | "error";
  message?: string;
  fields?: Partial<Record<LeadField, string>>;
  values?: Record<string, string>;
};

const MIN_FILL_MS = 2500;

// Driving adapter: translates the HTML form into a use case call.
export async function contactAction(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const get = (key: string) => String(formData.get(key) ?? "");
  const values = {
    name: get("name"),
    email: get("email"),
    company: get("company"),
    phone: get("phone"),
    service: get("service"),
    message: get("message"),
  };

  // Invisible challenge solved by the browser (Vercel BotID). Real people
  // never see it; a blocked person still gets a way to reach us.
  const verification = await checkBotId();
  if (verification.isBot) {
    return {
      status: "error",
      message:
        "No hemos podido verificar el envío. Recarga la página e inténtalo de nuevo, o escríbenos por correo.",
      values,
    };
  }

  // Spam traps: a hidden field bots fill in, and forms sent faster than a human can type.
  const startedAt = Number(get("started_at"));
  if (get("website") || (startedAt && Date.now() - startedAt < MIN_FILL_MS)) {
    return { status: "ok", message: "¡Recibido! Te respondemos muy pronto." };
  }

  try {
    await submitLead({
      ...values,
      consent: formData.get("consent") === "on",
      source: (await headers()).get("referer") ?? undefined,
    });
    return {
      status: "ok",
      message:
        "¡Recibido! Te escribimos en menos de 24 horas laborables para buscar hueco para el diagnóstico.",
    };
  } catch (error) {
    if (error instanceof InvalidLeadError) {
      return {
        status: "error",
        message: "Revisa los campos marcados, por favor.",
        fields: error.fields,
        values,
      };
    }
    if (error instanceof TooManyLeadsError) {
      return {
        status: "error",
        message:
          "Ya hemos recibido varios mensajes tuyos. Te respondemos enseguida.",
        values,
      };
    }
    if (error instanceof LeadsOverloadedError) {
      console.error("[contact] hourly limit reached: possible flood");
      return {
        status: "error",
        message:
          "Ahora mismo estamos recibiendo demasiados mensajes. Inténtalo dentro de un rato o escríbenos por correo.",
        values,
      };
    }
    console.error("[contact] unexpected error", error);
    return {
      status: "error",
      message:
        "No hemos podido enviar el mensaje. Inténtalo de nuevo en un momento o escríbenos por correo.",
      values,
    };
  }
}

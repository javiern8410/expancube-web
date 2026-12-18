// Domain: pure TypeScript. No framework, database or I/O imports.

export const SERVICES = [
  "automation",
  "custom-software",
  "call",
  "other",
] as const;
export type Service = (typeof SERVICES)[number];

export type LeadField =
  | "name"
  | "email"
  | "phone"
  | "service"
  | "message"
  | "consent";

export class InvalidLeadError extends Error {
  constructor(readonly fields: Partial<Record<LeadField, string>>) {
    super(`Invalid lead: ${Object.keys(fields).join(", ")}`);
    this.name = "InvalidLeadError";
  }
}

export class TooManyLeadsError extends Error {
  constructor() {
    super("Too many contact requests from this email");
    this.name = "TooManyLeadsError";
  }
}

/** The form is receiving more requests than a real audience would send. */
export class LeadsOverloadedError extends Error {
  constructor() {
    super("Too many contact requests overall");
    this.name = "LeadsOverloadedError";
  }
}

export type Lead = {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly company: string | null;
  readonly phone: string | null;
  readonly service: Service;
  readonly message: string;
  readonly source: string | null;
  readonly consentAt: Date;
  readonly createdAt: Date;
};

export type LeadInput = {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  service: string;
  message: string;
  source?: string;
  consent: boolean;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[0-9 ()-]{6,20}$/;

const clean = (value: string | undefined, max: number) => {
  const text = (value ?? "").trim().replace(/\s+/g, " ");
  return text.length > 0 ? text.slice(0, max) : null;
};

export function createLead(input: LeadInput, id: string, now: Date): Lead {
  const errors: Partial<Record<LeadField, string>> = {};

  const name = clean(input.name, 100);
  if (!name || name.length < 2) errors.name = "Dinos cómo te llamas.";

  const email = (input.email ?? "").trim().toLowerCase();
  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    errors.email = "Revisa el email: parece que falta algo.";
  }

  const phone = clean(input.phone, 20);
  if (phone && !PHONE_PATTERN.test(phone)) {
    errors.phone = "Escribe solo números, con prefijo si quieres.";
  }

  const service = SERVICES.find((s) => s === input.service);
  if (!service) errors.service = "Elige qué necesitas.";

  const message = (input.message ?? "").trim().slice(0, 2000);
  if (message.length < 10) {
    errors.message = "Cuéntanos un poco más (al menos una frase).";
  }

  if (!input.consent) {
    errors.consent = "Necesitamos tu permiso para responderte.";
  }

  if (Object.keys(errors).length > 0 || !name || !service) {
    throw new InvalidLeadError(errors);
  }

  return {
    id,
    name,
    email,
    company: clean(input.company, 120),
    phone,
    service,
    message,
    source: clean(input.source, 120),
    consentAt: now,
    createdAt: now,
  };
}

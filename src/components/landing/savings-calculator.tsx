"use client";

import Link from "next/link";
import { useId, useState } from "react";
import {
  estimateSavings,
  WORKING_WEEKS_PER_YEAR,
} from "@/features/savings/estimate";
import { IconArrow } from "./icons";
import { Section } from "./section";

const field =
  "w-full rounded-xl border border-brand-200 bg-white px-4 py-3 text-lg text-ink transition-colors focus:border-brand-700 focus:outline-none";

const euros = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});
const number = new Intl.NumberFormat("es-ES");

export function SavingsCalculator() {
  const [people, setPeople] = useState("2");
  const [hours, setHours] = useState("5");
  const [cost, setCost] = useState("20");
  const r = estimateSavings({
    people: Number(people),
    hoursPerWeek: Number(hours),
    costPerHour: Number(cost),
  });

  return (
    <Section
      id="calculadora"
      tone="peach"
      eyebrow="Calculadora"
      title="¿Cuánto os cuesta el trabajo repetitivo?"
      intro="Piensa en una tarea que hacéis a mano cada semana: pasar datos, preparar presupuestos, montar informes. Pon vuestras cifras y mira lo que supone en un año."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="grid gap-5 rounded-3xl border border-brand-100 bg-white p-7">
          <NumberField
            label="Personas que la hacen"
            value={people}
            onChange={setPeople}
            max={500}
          />
          <NumberField
            label="Horas a la semana, por persona"
            value={hours}
            onChange={setHours}
            max={60}
            step={0.5}
          />
          <NumberField
            label="Coste por hora para la empresa (€)"
            hint="Sueldo más Seguridad Social, dividido entre las horas trabajadas. El 20 es solo un ejemplo: pon el vuestro."
            value={cost}
            onChange={setCost}
            max={500}
          />
        </div>

        <div
          className="flex flex-col justify-between rounded-3xl bg-brand-900 p-7 text-white"
          aria-live="polite"
        >
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-200">
              Al año
            </p>
            <p className="mt-3 font-display text-5xl md:text-6xl">
              {euros.format(r.costPerYear)}
            </p>
            <p className="mt-4 text-lg text-brand-100">
              {number.format(r.hoursPerYear)} horas, unas{" "}
              {number.format(r.workdaysPerYear)} jornadas completas, dedicadas a
              una tarea que se puede automatizar en buena parte.
            </p>
          </div>
          <div className="mt-8">
            <Link
              href="/#contacto"
              className="btn bg-white text-brand-900 hover:bg-brand-50"
            >
              Vemos juntos cuánto se puede recuperar
              <IconArrow className="size-5" />
            </Link>
            <p className="mt-4 text-sm text-brand-200">
              Cálculo orientativo con {WORKING_WEEKS_PER_YEAR} semanas
              laborables al año. No guardamos ni enviamos estas cifras.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}

function NumberField({
  label,
  hint,
  value,
  onChange,
  max,
  step = 1,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (value: string) => void;
  max: number;
  step?: number;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block font-semibold">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-sm text-ink-soft">
          {hint}
        </p>
      )}
      <input
        id={id}
        type="number"
        inputMode="decimal"
        min={0}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-describedby={hint ? `${id}-hint` : undefined}
        className={`${field} mt-2`}
      />
    </div>
  );
}
